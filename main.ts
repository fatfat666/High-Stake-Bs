// main.ts – entry point for the game UI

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
