const { deptNames } = require("./depts.js");
const { medicalCenterDepts } = require("./medical center depts.js");
const { worksServiceDepts } = require("./works service depts.js");
const { itDept } = require("./itdept.js");

//Merge department arrays together
const staffDepts = deptNames.concat(medicalCenterDepts, worksServiceDepts, itDept, "Library", "Hostel");

const staffIds = [];
const appYear = 25;
//Create an array of staff IDs
for (let serialNum = 1; serialNum < 1000; serialNum++) {
    const lisStaffId = `MOUAU/STA/LIS/${appYear}/${serialNum}`;
    const infStaffId = `MOUAU/STA/INF/${appYear}/${serialNum}`;
    const cmeStaffId = `MOUAU/STA/CME/${appYear}/${serialNum}`;
    const electStaffId = `MOUAU/STA/EEE/${appYear}/${serialNum}`;
    const cmsStaffId = `MOUAU/STA/CMS/${appYear}/${serialNum}`;
    const robStaffId = `MOUAU/STA/ROB/${appYear}/${serialNum}`;
    const lawStaffId = `MOUAU/STA/LAW/${appYear}/${serialNum}`;
    const ecoStaffId = `MOUAU/STA/ECO/${appYear}/${serialNum}`;
    const accStaffId = `MOUAU/STA/ACC/${appYear}/${serialNum}`;
    const medStaffId = `MOUAU/STA/MED/${appYear}/${serialNum}`;
    const rehStaffId = `MOUAU/STA/REH/${appYear}/${serialNum}`;
    const hostStaffId = `MOUAU/STA/HOST/${appYear}/${serialNum}`;
    const itStaffId = `MOUAU/STA/IT/${appYear}/${serialNum}`;
    const libStaffId = `MOUAU/STA/LIB/${appYear}/${serialNum}`;
    const medcenRadStaffId = `MOUAU/STA/MEDCEN/RAD/${appYear}/${serialNum}`;
    const medcenLabStaffId = `MOUAU/STA/MEDCEN/LAB/${appYear}/${serialNum}`;
    const medcenRegStaffId = `MOUAU/STA/MEDCEN/REG/${appYear}/${serialNum}`;
    const medcenPhaStaffId = `MOUAU/STA/MEDCEN/PHA/${appYear}/${serialNum}`;
    const medcenPhyStaffId = `MOUAU/STA/MEDCEN/PHY/${appYear}/${serialNum}`;
    const worksElectStaffId = `MOUAU/STA/WORKS/EE/${appYear}/${serialNum}`;
    const worksMechStaffId = `MOUAU/STA/WORKS/MECH/${appYear}/${serialNum}`;
    const worksSweStaffId = `MOUAU/STA/WORKS/SEW/${appYear}/${serialNum}`;
    const worksPluStaffId = `MOUAU/STA/WORKS/PLU/${appYear}/${serialNum}`;
    const worksACStaffId = `MOUAU/STA/WORKS/AC/${appYear}/${serialNum}`;
    const worksEnvStaffId = `MOUAU/STA/WORKS/ENV/${appYear}/${serialNum}`;
    staffIds.push(lisStaffId, infStaffId, cmeStaffId, electStaffId, cmsStaffId,
        robStaffId, lawStaffId, ecoStaffId, accStaffId, medStaffId, rehStaffId,
        hostStaffId, itStaffId, libStaffId, medcenRadStaffId, medcenLabStaffId,
        medcenRegStaffId, medcenPhaStaffId, medcenPhyStaffId, worksElectStaffId,
        worksMechStaffId, worksSweStaffId, worksPluStaffId, worksACStaffId, worksEnvStaffId,
    );
}

module.exports.staffDepts = staffDepts;
module.exports.staffIds = staffIds;

