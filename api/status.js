module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.status(200).json({
    status: 'ONLINE',
    project: 'AegisVision: Autonomous Multi-Agent Visual Inspection & Verifiable Smart Contract Settlement Protocol',
    version: '1.0.0',
    network: 'Base Sepolia (Chain ID: 84532)',
    models: {
      perception: 'YOLOv11s + Segment Anything 2 (SAM 2) + Gemini 2.5 Flash',
      agents: ['PerceptionAgent', 'ForensicAntiSpoofAgent', 'EstimatorActuarialAgent', 'BlockchainOracleSigner']
    },
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
};
