function skillsMember() {   
    // Member properties
    this.name = "";
    this.age = 0;
    this.skills = [];
}

// Member methods
skillsMember.prototype.addSkill = function(skill) {
    this.skills.push(skill);
};

skillsMember.prototype.getInfo = function() {
    return {
        name: this.name,
        age: this.age,
        skills: this.skills
    };
};
module.exports = skillsMember;