// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title ProofOfInspectionRegistry
 * @notice Immutable On-Chain Registry of Computer Vision Audits & Model Inferences
 */
contract ProofOfInspectionRegistry {
    struct InspectionRecord {
        string claimId;
        string ipfsCid;
        string defectCategory;
        uint8 severity;
        uint16 confidenceBps; // e.g. 9640 = 96.40%
        uint256 timestamp;
        address oracleSigner;
    }

    mapping(string => InspectionRecord) public records;
    string[] public allClaimIds;

    event InspectionLogged(
        string indexed claimId,
        string ipfsCid,
        string defectCategory,
        uint8 severity,
        uint16 confidenceBps
    );

    function registerInspection(
        string calldata claimId,
        string calldata ipfsCid,
        string calldata defectCategory,
        uint8 severity,
        uint16 confidenceBps
    ) external {
        require(records[claimId].timestamp == 0, "Record already exists");

        records[claimId] = InspectionRecord({
            claimId: claimId,
            ipfsCid: ipfsCid,
            defectCategory: defectCategory,
            severity: severity,
            confidenceBps: confidenceBps,
            timestamp: block.timestamp,
            oracleSigner: msg.sender
        });

        allClaimIds.push(claimId);

        emit InspectionLogged(claimId, ipfsCid, defectCategory, severity, confidenceBps);
    }

    function totalInspections() external view returns (uint256) {
        return allClaimIds.length;
    }
}
