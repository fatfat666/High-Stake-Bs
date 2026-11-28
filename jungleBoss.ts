// Jungle area and boss implementation

interface Buff {
  name: string;
  duration: number; // seconds
  apply(target: Entity): void;
}

class Entity {
  name: string;
  health: number;
  buffs: Buff[] = [];

  constructor(name: string, health: number) {
    this.name = name;
    this.health = health;
  }

  addBuff(buff: Buff) {
    this.buffs.push(buff);
    buff.apply(this);
  }
}

class Team {
  members: Entity[];

  constructor(members: Entity[]) {
    this.members = members;
  }

  applyBuffToAll(buff: Buff) {
    this.members.forEach(m => m.addBuff(buff));
  }
}

// Specific buffs
class AttackBuff implements Buff {
  name = "AttackBoost";
  duration: number;
  constructor(duration: number = 30) {
    this.duration = duration;
  }
  apply(target: Entity) {
    // placeholder: increase attack stat
    console.log(`${target.name} receives ${this.name} for ${this.duration}s`);
  }
}

// Jungle area
class Jungle {
  boss: JungleBoss;
  constructor(boss: JungleBoss) {
    this.boss = boss;
  }

  enter(team: Team) {
    console.log("Team entered the Jungle.");
    this.boss.fight(team);
  }
}

// Boss that grants buff to whole team and spawns a buffed minion
class JungleBoss extends Entity {
  minion: Minion;

  constructor(name: string = "Jungle Overlord", health: number = 5000) {
    super(name, health);
    this.minion = new Minion();
  }

  fight(team: Team) {
    console.log(`${this.name} engages the team!`);
    // Grant team-wide buff
    const teamBuff = new AttackBuff(45);
    team.applyBuffToAll(teamBuff);
    // Spawn buffed minion
    this.minion.applyBuff(new AttackBuff(60));
    console.log(`A buffed minion ${this.minion.name} joins the fight!`);
    // Additional fight logic would go here...
  }
}

// Buffed minion
class Minion extends Entity {
  constructor(name: string = "Buffed Minion", health: number = 1500) {
    super(name, health);
  }

  applyBuff(buff: Buff) {
    this.addBuff(buff);
  }
}

// Example usage (remove or adapt in real game loop)
const team = new Team([
  new Entity("Hero1", 2000),
  new Entity("Hero2", 1800),
  new Entity("Hero3", 1900),
]);

const boss = new JungleBoss();
const jungle = new Jungle(boss);
jungle.enter(team);
