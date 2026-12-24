"use strict";
class crewMember {
}
class pilot extends crewMember {
    name;
    constructor(name) {
        super();
        this.name = name;
    }
    getDetails() {
        return `Crew Name: ${this.name}`;
    }
    getRole() {
        return "Pilot";
    }
}
class cabinCrew extends crewMember {
    name;
    constructor(name) {
        super();
        this.name = name;
    }
    getDetails() {
        return `Crew Name: ${this.name}`;
    }
    getRole() {
        return "Cabin Crew";
    }
}
const p = new pilot("Amul");
const c = new cabinCrew("henil");
console.log(p.getDetails());
console.log(p.getRole());
console.log(c.getDetails());
console.log(c.getRole());
