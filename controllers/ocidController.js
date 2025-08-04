const dotenv = require('dotenv');
dotenv.config();

let ocidStatus = 'disconnected'; // Fake memory state

// Generate Redirect URL to OCID login page
exports.generateOCIDRedirect = async (req, res) => {
  try {
    const redirectUri = process.env.REDIRECT_URI;

    const ocidLoginUrl = `https://id.opencampus.xyz/connect?redirectUri=${encodeURIComponent(redirectUri)}`;

    ocidStatus = 'connecting'; // temporary state
    res.status(200).json({
      message: 'Redirect to OpenCampusID login',
      redirectUrl: ocidLoginUrl
    });
  } catch (error) {
    console.error('Error generating OCID redirect:', error);
    res.status(500).json({ error: 'Failed to generate redirect URL' });
  }
};

// Optional: Receive token sent from frontend and confirm login
exports.verifyOCIDToken = async (req, res) => {
  const { token } = req.body;

  if (!token) {
    return res.status(400).json({ error: 'Missing token' });
  }

  try {
    // You can later verify the token with OCID if they expose a public key or token verification endpoint.
    ocidStatus = 'connected';
    res.status(200).json({ message: 'Token received and user connected', status: ocidStatus });
  } catch (error) {
    console.error('Token verification failed:', error);
    res.status(500).json({ error: 'Token verification failed' });
  }
};

// Get connection status
exports.getStatus = async (req, res) => {
  res.status(200).json({ status: ocidStatus });
};

// Disconnect user
exports.disconnectUser = async (req, res) => {
  ocidStatus = 'disconnected';
  res.status(200).json({ message: 'Disconnected from OCID' });
};
