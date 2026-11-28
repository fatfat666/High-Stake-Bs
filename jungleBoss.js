// Jungle area and boss implementation (JavaScript version)

class Buff {
  constructor(name, duration) {
    this.name = name;
    this.duration = duration; // seconds
  }
  apply(target) {
    // placeholder: implement effect
    console.log(`${target.name} receives ${this.name} for ${this.duration}s`);
  }
}

class Entity {
  constructor(name, health) {
    this.name = name;
    this.health = health;
    this.buffs = [];
  }
  addBuff(buff) {
    this.buffs.push(buff);
    buff.apply(this);
  }
}

class Team {
  constructor(members) {
    this.members = members;
  }
  applyBuffToAll(buff) {
    this.members.forEach(m => m.addBuff(buff));
  }
}

class AttackBuff extends Buff {
  constructor(duration = 30) {
    super("AttackBoost", duration);
  }
}

class Minion extends Entity {
  constructor(name = "Buffed Minion", health = 1500) {
    super(name, health);
  }
  applyBuff(buff) {
    this.addBuff(buff);
  }
}

export class JungleBoss extends Entity {
  constructor(name = "Jungle Overlord", health = 5000) {
    super(name, health);
    this.minion = new Minion();
  }
  fight(team) {
    console.log(`${this.name} engages the team!`);
    const teamBuff = new AttackBuff(45);
    team.applyBuffToAll(teamBuff);
    // Spawn buffed minion
    this.minion.applyBuff(new AttackBuff(60));
    console.log(`A buffed minion ${this.minion.name} joins the fight!`);
    // Additional fight logic can be added here
  }
}

  constructor(name = "Jungle Overlord", health = 5000) {
    super(name, health);
    this.minion = new Minion();
  }
  fight(team) {
    console.log(`${this.name} engages the team!`);
    const teamBuff = new AttackBuff(45);
    team.applyBuffToAll(teamBuff);
    // Spawn buffed minion
    this.minion.applyBuff(new AttackBuff(60));
    console.log(`A buffed minion ${this.minion.name} joins the fight!`);
    // Additional fight logic can be added here
  }
}

class Jungle {
  constructor(boss) {
    this.boss = boss;
  }
  enter(team) {
    console.log("Team entered the Jungle.");
    this.boss.fight(team);
  }
}
