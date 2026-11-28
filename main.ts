// main.ts – entry point for the game UI

// --- Jungle and boss implementation (merged from jungleBoss.ts) ---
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
  constructor(members: Entity[]) { this.members = members; }
  applyBuffToAll(buff: Buff) { this.members.forEach(m => m.addBuff(buff)); }
}

class AttackBuff implements Buff {
  name = "AttackBoost";
  duration: number;
  constructor(duration: number = 30) { this.duration = duration; }
  apply(target: Entity) { console.log(`${target.name} receives ${this.name} for ${this.duration}s`); }
}

class Minion extends Entity {
  constructor(name: string = "Buffed Minion", health: number = 1500) { super(name, health); }
  applyBuff(buff: Buff) { this.addBuff(buff); }
}

class JungleBoss extends Entity {
  minion: Minion;
  constructor(name: string = "Jungle Overlord", health: number = 5000) { super(name, health); this.minion = new Minion(); }
  fight(team: Team) {
    console.log(`${this.name} engages the team!`);
    const teamBuff = new AttackBuff(45);
    team.applyBuffToAll(teamBuff);
    this.minion.applyBuff(new AttackBuff(60));
    console.log(`A buffed minion ${this.minion.name} joins the fight!`);
  }
}

class Jungle {
  boss: JungleBoss;
  constructor(boss: JungleBoss) { this.boss = boss; }
  enter(team: Team) { console.log("Team entered the Jungle."); this.boss.fight(team); }
}

// --- UI and game setup ---
function createDemoTeam(): Team {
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

function addBuffToUI(buff: any, targetName: string) {
  const bar = document.getElementById('active-buffs-bar');
  if (!bar) return;
  const pill = document.createElement('div');
  pill.className = 'px-2 py-1 rounded bg-cyan-500/20 text-cyan-200 text-xs font-mono-tech';
  pill.textContent = `${targetName}: ${buff.name} (${buff.duration}s)`;
  bar.appendChild(pill);
  setTimeout(() => pill.remove(), buff.duration * 1000);
}

const originalAddBuff = Entity.prototype.addBuff;
Entity.prototype.addBuff = function (buff: any) {
  originalAddBuff.call(this, buff);
  addBuffToUI(buff, this.name);
};

function showMainMenu() {
  console.log('Main menu displayed – ready for player actions');
}

window.addEventListener('DOMContentLoaded', () => {
  showMainMenu();
  const jungleBtn = document.getElementById('btn-enter-jungle');
  if (jungleBtn) {
    jungleBtn.addEventListener('click', () => { console.log('Entering Jungle…'); jungle.enter(team); });
  }
});

// Import classes from the Jungle module (compiled output will be in the same folder after build)
import { Jungle, JungleBoss, Team, Entity, AttackBuff, Minion } from './jungleBoss';

// Simple function to create a demo team – replace with real game data later
function createDemoTeam(): Team {
  return new Team([
    new Entity('Hero1', 2000),
    new Entity('Hero2', 1800),
    new Entity('Hero3', 1900),
    new Entity('Hero4', 2100),
  ]);
}

// Initialise jungle components
const team = createDemoTeam();
const boss = new JungleBoss();
const jungle = new Jungle(boss);

// UI helper: show buff pills in the active buffs bar
function addBuffToUI(buff: any, targetName: string) {
  const bar = document.getElementById('active-buffs-bar');
  if (!bar) return;
  const pill = document.createElement('div');
  pill.className = 'px-2 py-1 rounded bg-cyan-500/20 text-cyan-200 text-xs font-mono-tech';
  pill.textContent = `${targetName}: ${buff.name} (${buff.duration}s)`;
  bar.appendChild(pill);
  setTimeout(() => pill.remove(), buff.duration * 1000);
}

// Hook into Entity.addBuff to automatically update UI
const originalAddBuff = Entity.prototype.addBuff;
Entity.prototype.addBuff = function (buff: any) {
  originalAddBuff.call(this, buff);
  addBuffToUI(buff, this.name);
};

// Main menu – for this example we just log a message when the page loads
function showMainMenu() {
  console.log('Main menu displayed – ready for player actions');
  // Here you could populate a real menu UI, highlight buttons, etc.
}

// Attach event listeners after DOM is ready
window.addEventListener('DOMContentLoaded', () => {
  showMainMenu();

  const jungleBtn = document.getElementById('btn-enter-jungle');
  if (jungleBtn) {
    jungleBtn.addEventListener('click', () => {
      console.log('Entering Jungle…');
      jungle.enter(team);
    });
  }
});
