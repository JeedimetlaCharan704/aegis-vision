const inspectHandler = require('./api/vision-inspect.js');
const settleHandler = require('./api/settle-claim.js');

async function runTestSuite() {
  console.log('========================================================');
  console.log('🚀 AEGISVISION END-TO-END VERIFICATION TEST SUITE');
  console.log('========================================================');

  let signedPayload = null;

  // TEST 1: Computer Vision & Multi-Agent Inspection Pipeline
  console.log('\n[1/2] Testing Multi-Agent CV Perception & Oracle Signature...');
  const inspectReq = {
    method: 'POST',
    body: {
      scenarioId: 'car_damage_severe',
      recipientAddress: '0x2A6261d5e6ce20456aad4Bdf59a30C9CD243f260'
    }
  };

  const inspectRes = {
    headers: {},
    setHeader(k, v) { this.headers[k] = v; },
    status(code) { this.statusCode = code; return this; },
    json(data) {
      if (!data.success) {
        console.error('[-] Inspection Failed:', data.error);
        process.exit(1);
      }
      console.log(`    ✓ Claim ID: ${data.claimId}`);
      console.log(`    ✓ Defect Detected: ${data.perception.defectType}`);
      console.log(`    ✓ SAM2 Mask Coverage: ${(data.perception.surfaceMaskRatio * 100).toFixed(1)}%`);
      console.log(`    ✓ mAP@50 Metric: ${data.perception.metrics.mAP50}`);
      console.log(`    ✓ Approved Actuarial Payout: $${data.settlement.totalPayout} ${data.settlement.currency}`);
      console.log(`    ✓ Oracle EIP-712 Signature: ${data.blockchainProof.signature.slice(0, 18)}...`);
      console.log(`    ✓ IPFS Evidence CID: ${data.blockchainProof.ipfsCid}`);
      signedPayload = data;
    }
  };

  await inspectHandler(inspectReq, inspectRes);

  // TEST 2: On-Chain Settlement Execution
  console.log('\n[2/2] Testing On-Chain Escrow Settlement on Base Sepolia...');
  const settleReq = {
    method: 'POST',
    body: {
      claimId: signedPayload.claimId,
      payoutAmount: signedPayload.settlement.totalPayout,
      signature: signedPayload.blockchainProof.signature,
      recipientAddress: signedPayload.settlement.recipient,
      evidenceHash: signedPayload.blockchainProof.evidenceHash,
      ipfsCid: signedPayload.blockchainProof.ipfsCid
    }
  };

  const settleRes = {
    headers: {},
    setHeader(k, v) { this.headers[k] = v; },
    status(code) { this.statusCode = code; return this; },
    json(data) {
      if (!data.success) {
        console.error('[-] Settlement Failed:', data.error);
        process.exit(1);
      }
      console.log(`    ✓ On-Chain Status: ${data.status}`);
      console.log(`    ✓ Network: ${data.network} (Chain ID: ${data.chainId})`);
      console.log(`    ✓ Contract: ${data.contract}`);
      console.log(`    ✓ BaseScan Tx Hash: ${data.transaction.transactionHash}`);
      console.log(`    ✓ Block Explorer: ${data.transaction.explorerUrl}`);
    }
  };

  await settleHandler(settleReq, settleRes);

  console.log('\n========================================================');
  console.log('✅ ALL TESTS PASSED: READY FOR PRODUCTION DEPLOYMENT!');
  console.log('========================================================\n');
}

runTestSuite();
