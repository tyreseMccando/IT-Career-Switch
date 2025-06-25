var assert = require("assert");
var Calculate =  require('../index.js')

describe('Calculate', () => {
  describe('.factorial', () => {
    it(' it will test if the output of 5! is equal to 120.', () =>{
      //setup
      const inputNumber = 5;
      const expectedResult = 120;

      //exercise
      const result = Calculate.factorial(inputNumber)
      //verify
      assert.equal(result, expectedResult)
    });
    it(' it will test if the output of 3! is equal to 6.', () =>{
      //setup
      const inputNumber = 3;
      const expectedResult = 6;

      //exercise
      const result = Calculate.factorial(inputNumber)
      //verify
      assert.equal(result, expectedResult)
  });
  it('returns correct value of 0!', () => {
    assert.equal(Calculate.factorial(0), 1);
    //setup
      const inputNumber = 0;
      const expectedResult = 1;

      //exercise
      const result = Calculate.factorial(inputNumber)
      //verify
      assert.equal(result, expectedResult)
  });
});
