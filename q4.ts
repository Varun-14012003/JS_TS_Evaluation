abstract class crewMember{
    abstract getDetails(): string;
    abstract getRole(): string;
}

class pilot extends crewMember{
    name: string;
    constructor(name: string){
        super();
        this.name = name;
    }
    getDetails(): string {
        return `Crew Name: ${this.name}`;
    }
    getRole(): string {
        return "Role: Pilot";
    }
}
class cabinCrew extends crewMember{
    name: string;
    constructor(name: string){
        super();
        this.name = name;
    }
    getDetails(): string {
        return `Crew Name: ${this.name}`;
    }
    getRole(): string {
        return "Role: Cabin Crew";
    }
}

const p = new pilot("Amul");
const c = new cabinCrew("Henil");
console.log(p.getDetails());
console.log(p.getRole());
console.log(c.getDetails());
console.log(c.getRole());





