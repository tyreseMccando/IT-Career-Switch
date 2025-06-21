// Returns a random DNA base
const returnRandBase = () => {
  const dnaBases = ['A', 'T', 'C', 'G']
  return dnaBases[Math.floor(Math.random() * 4)] 
}

// Returns a random single strand of DNA containing 15 bases
const mockUpStrand = () => {
  const newStrand = []
  for (let i = 0; i < 15; i++) {
    newStrand.push(returnRandBase())
  }
  return newStrand
}

//Checkpoint 3 + 4:
function pAequorFactory(specimenNum, dna) {
  return {
    specimenNum: specimenNum,
    dna: dna,
    mutate() {
  // 1. Pick a random index: use Math.random() * 15
  const randIndex = Math.floor(Math.random() * 15);
  // 2. Get current base at that index: this.dna[index]
  const currentBase = this.dna[randIndex];
  // 3. Create an array of other possible bases
  const dnaBases = ['A', 'T', 'C', 'G'];
  const possibleBases = dnaBases.filter(base => base !== currentBase)
  // 4. Randomly choose a new base from that array
  const newBase = possibleBases[Math.floor(Math.random() * possibleBases.length)]
  // 5. Replace the base in this.dna at that index
  this.dna[randIndex] = newBase;
  // 6. Return this.dna
  return this.dna;
    }, //Checkpoint 5:
    compareDNA(otherOrganism) {
      let matchCount = 0;
      for (let i = 0; i < 15; i++) {
        if (this.dna[i] === otherOrganism.dna[i]) {
          matchCount++;
          }
        }
      let percentage = (matchCount / this.dna.length) * 100;
      console.log(`specimen #${this.specimenNum} and specimen #${otherOrganism.specimenNum} have ${percentage}% DNA in common`);
      }, // Checkpoint 6:
      willLikelySurvive() {
        let survivalCount = 0;
        for (let dna of this.dna) {
          if (dna === 'C' || dna == 'G') {
          survivalCount++;
          }
        }
        let percentage = (survivalCount / this.dna.length) * 100
        if (percentage >= 60) {
          return true;
          } else {
            return false;
            }
          } 
        }
      }

//Checkpoint 7:
const study = [];
let specimenNum = 1;

while (study.length < 30) {
  const newOrg = pAequorFactory(specimenNum, mockUpStrand());
  if (newOrg.willLikelySurvive()) {
    study.push(newOrg);
  }
  specimenNum++;
}

console.log(`Total specimens generated to get 30 survivors: ${specimenNum - 1}`);

const testOrganism = pAequorFactory(1, mockUpStrand());
console.log('Before:', testOrganism.dna);
testOrganism.mutate();
console.log('After: ', testOrganism.dna);
const org1 = pAequorFactory(1, mockUpStrand());
const org2 = pAequorFactory(2, mockUpStrand());
org1.compareDNA(org2);
const org = pAequorFactory(1, mockUpStrand());
console.log(org.dna);
console.log(org.willLikelySurvive()); 
console.log('Surviving Specimens:');
console.log(study);


