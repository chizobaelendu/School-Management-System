/*
module.exports.shelveIds = [
    "MOUAU/LIB1/SHE1", "MOUAU/LIB1/SHE2", "MOUAU/LIB1/SHE3", "MOUAU/LIB1/SHE4", "MOUAU/LIB1/SHE5", "MOUAU/LIB1/SHE6", "MOUAU/LIB1/SHE7", "MOUAU/LIB1/SHE8", "MOUAU/LIB1/SHE9", 
    "MOUAU/LIB2/SHE1", "MOUAU/LIB2/SHE2", "MOUAU/LIB2/SHE3", "MOUAU/LIB2/SHE4", "MOUAU/LIB2/SHE5", "MOUAU/LIB2/SHE6", "MOUAU/LIB2/SHE7", "MOUAU/LIB2/SHE8", "MOUAU/LIB2/SHE9"
];
*/

const shelveIds = [];

for (let serialNum = 1; serialNum <= 9; serialNum++) {
    const lib1 = `MOUAU/LIB1/SHE${serialNum}`;
    const lib2 = `MOUAU/LIB2/SHE${serialNum}`; 
    shelveIds.push(lib1, lib2);
}

module.exports.shelveNames = ["Library Science", "Information Science", "Engineering Technology", "Computing Technology", "Law", "Management Science", "Medical Science"];
module.exports.shelveIds = shelveIds;
