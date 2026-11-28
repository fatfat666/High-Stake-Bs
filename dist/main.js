// dist/main.js – compiled output (no TS compiler needed)

class Buff {
  constructor(name, duration) {
    this.name = name;
    this.duration = duration;
  }
  apply(target) {}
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
  apply(target) {
    console.log(`${target.name} receives ${this.name} for ${this.duration}s`);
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
class JungleBoss extends Entity {
  constructor(name = "Jungle Overlord", health = 5000) {
    super(name, health);
    this.minion = new Minion();
  }
  fight(team) {
    console.log(`${this.name} engages the team!`);
    const teamBuff = new AttackBuff(45);
    team.applyBuffToAll(teamBuff);
    this.minion.applyBuff(new AttackBuff(60));
    console.log(`A buffed minion ${this.minion.name} joins the fight!`);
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

function createDemoTeam() {
  return new Team([
    new Entity('Hero1', 2000),
    new Entity('Hero2', 1800),
    new Entity('Hero3', 1900),
    new Entity('Hero4', 2100),
  ]);
}
const team = createDemoTeam();
const boss = new JungleBoss();
const jungle = new Jungle(boss);

function addBuffToUI(buff, targetName) {
  const bar = document.getElementById('active-buffs-bar');
  if (!bar) return;
  const pill = document.createElement('div');
  pill.className = 'px-2 py-1 rounded bg-cyan-500/20 text-cyan-200 text-xs font-mono-tech';
  pill.textContent = `${targetName}: ${buff.name} (${buff.duration}s}`;
  bar.appendChild(pill);
  setTimeout(() => pill.remove(), buff.duration * 1000);
}
const originalAddBuff = Entity.prototype.addBuff;
Entity.prototype.addBuff = function(buff) {
  originalAddBuff.call(this, buff);
  addBuffToUI(buff, this.name);
};
function showMainMenu() {
  console.log('Main menu displayed – ready for player actions');
}
window.addEventListener('DOMContentLoaded', () => {
  showMainMenu();
  document.getElementById('btn-enter-jungle')?.addEventListener('click', () => {
    console.log('Entering Jungle…');
    jungle.enter(team);
  });
});
