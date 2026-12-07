const test=require("node:test"),assert=require("node:assert/strict");
const {validEmail,validPassword,validateMarks,canSubmit,calculatePercentage,calculateSGPA,calculateCGPA}=require("../lib");
test("email validation",()=>{assert.equal(validEmail("a@b.com"),true);assert.equal(validEmail("student@"),false)});
test("password minimum length",()=>{assert.equal(validPassword("Strong123"),true);assert.equal(validPassword("short"),false)});
test("marks boundaries and invalid values",()=>{assert.equal(validateMarks(0,100),true);assert.equal(validateMarks(100,100),true);assert.equal(validateMarks(-1,100),false);assert.equal(validateMarks(101,100),false);assert.equal(validateMarks(2,0),false)});
test("deadline inclusive at exact time",()=>{let d="2027-01-15T23:59:00Z";assert.equal(canSubmit("2027-01-15T23:58:59Z",d),true);assert.equal(canSubmit(d,d),true);assert.equal(canSubmit("2027-01-16T00:00:00Z",d),false)});
test("percentage calculation",()=>{assert.equal(calculatePercentage(88,100),88);assert.throws(()=>calculatePercentage(101,100))});
test("credit weighted SGPA",()=>{assert.equal(calculateSGPA([{credits:4,gradePoint:9},{credits:3,gradePoint:8}]),8.57);assert.throws(()=>calculateSGPA([{credits:0,gradePoint:9}]))});
test("credit weighted CGPA",()=>{assert.equal(calculateCGPA([{credits:20,sgpa:8},{credits:22,sgpa:9}]),8.52);assert.throws(()=>calculateCGPA([]))});