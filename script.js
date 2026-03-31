const terminalOutput = document.getElementById("terminal-output");
const terminalForm = document.getElementById("terminal-form");
const commandInput = document.getElementById("command-input");
const promptPath = document.getElementById("prompt-path");
const pathDisplay = document.getElementById("path-display");
const systemStatus = document.getElementById("system-status");
const threatLevel = document.getElementById("threat-level");
const signalStatus = document.getElementById("signal-status");
const nodeCount = document.getElementById("node-count");
const themeButtons = document.querySelectorAll(".theme-button");
const quickCommandButtons = document.querySelectorAll(".quick-commands button");

const delay = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

const fileSystem = {
  "/": {
    type: "dir",
    children: {
      logs: {
        type: "dir",
        children: {
          "intrusion.log": {
            type: "file",
            content:
              "[02:14:09] anomaly detected\n[02:14:12] port mirror engaged\n[02:14:18] ghost packet flood resolved",
          },
        },
      },
      vault: {
        type: "dir",
        children: {
          "secret.txt": {
            type: "file",
            content:
              "Project Chimera status: simulated breach environment only.\nNo real targets. No real payloads. Maximum cinematic nonsense.",
          },
          "access_codes.txt": {
            type: "file",
            content:
              "VX-204\nBLACKNODE-77\nOMEGA-GATE\nThese codes do nothing, but they look expensive.",
          },
        },
      },
      intel: {
        type: "dir",
        children: {
          "targets.txt": {
            type: "file",
            content:
              "alpha-node.internal\nshadow-relay.net\norbital-mirror.proxy\nNone of these are real endpoints.",
          },
        },
      },
      "readme.sys": {
        type: "file",
        content:
          "Welcome to the breach simulator.\nType help to see available commands.\nEverything here is fictional.",
      },
    },
  },
};

const themeMap = {
  matrix: {
    className: "theme-matrix",
    threat: "Elevated",
    signal: "Stable",
    nodes: "24",
  },
  alert: {
    className: "theme-alert",
    threat: "Critical",
    signal: "Volatile",
    nodes: "31",
  },
  ice: {
    className: "theme-ice",
    threat: "Stealth",
    signal: "Encrypted",
    nodes: "18",
  },
};

let currentPath = "/";
let booted = false;
let busy = true;

function scrollTerminal() {
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function createLine(text, className = "system") {
  const line = document.createElement("div");
  line.className = `line ${className}`;
  line.textContent = text;
  terminalOutput.appendChild(line);
  scrollTerminal();
  return line;
}

function createGlitchLine(text, className = "success") {
  const line = createLine(text, `${className} glitch`);
  line.dataset.text = text;
  return line;
}

function createCommandLine(command) {
  const line = document.createElement("div");
  line.className = "line command";
  line.innerHTML = `<span class="prompt">visitor@sim</span>:<span class="current-path">${currentPath}</span><span class="prompt-symbol">$</span> <span class="typed-command"></span>`;
  line.querySelector(".typed-command").textContent = command;
  terminalOutput.appendChild(line);
  scrollTerminal();
}

function updatePathUI() {
  promptPath.textContent = currentPath;
  pathDisplay.textContent = `PATH: ${currentPath}`;
}

function resolvePath(path) {
  if (!path || path === ".") return currentPath;
  if (path === "/") return "/";

  const segments = (path.startsWith("/") ? path : `${currentPath}/${path}`)
    .split("/")
    .filter(Boolean);

  const normalized = [];
  for (const segment of segments) {
    if (segment === ".") continue;
    if (segment === "..") {
      normalized.pop();
      continue;
    }
    normalized.push(segment);
  }

  return `/${normalized.join("/")}`.replace(/\/+/g, "/") || "/";
}

function getNode(path) {
  if (path === "/") return fileSystem["/"];

  const segments = path.split("/").filter(Boolean);
  let node = fileSystem["/"];

  for (const segment of segments) {
    if (!node.children || !node.children[segment]) {
      return null;
    }
    node = node.children[segment];
  }

  return node;
}

async function printSequence(lines, options = {}) {
  const {
    className = "system",
    stepDelay = 280,
    randomExtraDelay = 120,
    glitch = false,
  } = options;

  for (const text of lines) {
    if (glitch) {
      createGlitchLine(text, className);
    } else {
      createLine(text, className);
    }
    await delay(stepDelay + Math.floor(Math.random() * randomExtraDelay));
  }
}

function showHelp() {
  const helpText = [
    "Available commands:",
    "help              Display command reference",
    "scan              Run a fake vulnerability sweep",
    "hack              Simulate a breach attempt",
    "trace target      Trace a fictional endpoint",
    "crack password    Run password cracking theatre",
    "ls                List files in current directory",
    "cd <dir>          Change directory",
    "cat <file>        Read a file",
    "clear             Clear the terminal",
    "theme <mode>      Switch theme: matrix, alert, ice",
    "status            Show active system metrics",
    "exit              Close the session theatrically",
  ];

  helpText.forEach((entry, index) => {
    createLine(entry, index === 0 ? "warning" : "system");
  });
}

async function runScan() {
  await printSequence(
    [
      "Scanning target surface...",
      "Accessing node 4...",
      "Mirroring traffic signatures...",
      "Firewall bypassed.",
      "System vulnerability found at port 443.",
    ],
    { stepDelay: 320 }
  );
  createGlitchLine("SCAN COMPLETE: 1 exploitable weakness detected");
}

async function runHack() {
  await printSequence(
    [
      "Injecting ghost credentials...",
      "Spoofing admin handshake...",
      "Escalating permission ladder...",
      "Security daemon confused.",
      "Payload accepted by fake target.",
    ],
    { stepDelay: 300, randomExtraDelay: 180 }
  );
  createGlitchLine("ACCESS GRANTED", "success");
}

async function runTrace() {
  await printSequence(
    [
      "Locating IP...",
      "Proxy bypassed...",
      "Tracing route...",
      "Triangulating relay nodes...",
    ],
    { stepDelay: 330 }
  );

  const locations = [
    "Moscow, Russia",
    "Reykjavik, Iceland",
    "Tokyo, Japan",
    "Sao Paulo, Brazil",
    "Bucharest, Romania",
  ];
  const location = locations[Math.floor(Math.random() * locations.length)];
  createGlitchLine(`TARGET LOCATED: ${location}`);
}

async function runCrackPassword() {
  const attempts = [
    "1A8D2-X",
    "P@ssX12",
    "VX-909-ROOT",
    "0mn1-Sh4d0w",
  ];

  createLine("Bruteforcing encrypted credentials...", "warning");

  for (const attempt of attempts) {
    createLine(`Trying: ${attempt}`, "dim");
    await delay(260);
  }

  createLine("Hash collision confirmed.", "system");
  createGlitchLine("PASSWORD MATCHED");
  createGlitchLine("ACCESS GRANTED");
}

function listDirectory() {
  const node = getNode(currentPath);
  if (!node || node.type !== "dir") {
    createLine("Directory stream unavailable.", "error");
    return;
  }

  const entries = Object.entries(node.children || {});
  if (entries.length === 0) {
    createLine("directory empty", "dim");
    return;
  }

  entries.forEach(([name, child]) => {
    createLine(`${child.type === "dir" ? "[DIR]" : "[FILE]"} ${name}`, "system");
  });
}

function changeDirectory(target) {
  if (!target) {
    currentPath = "/";
    updatePathUI();
    createLine("Moved to root directory.", "system");
    return;
  }

  const resolved = resolvePath(target);
  const node = getNode(resolved);
  if (!node || node.type !== "dir") {
    createLine(`cd: no such directory: ${target}`, "error");
    return;
  }

  currentPath = resolved;
  updatePathUI();
  createLine(`Directory changed to ${currentPath}`, "system");
}

function catFile(target) {
  if (!target) {
    createLine("cat: file name required", "error");
    return;
  }

  const resolved = resolvePath(target);
  const node = getNode(resolved);
  if (!node || node.type !== "file") {
    createLine(`cat: file not found: ${target}`, "error");
    return;
  }

  node.content.split("\n").forEach((line) => createLine(line, "system"));
}

function showStatus() {
  [
    `Current path: ${currentPath}`,
    `Threat level: ${threatLevel.textContent}`,
    `Signal status: ${signalStatus.textContent}`,
    `Node count: ${nodeCount.textContent}`,
    `Session state: ${booted ? "active" : "booting"}`,
  ].forEach((line) => createLine(line, "system"));
}

function clearTerminal() {
  terminalOutput.innerHTML = "";
}

function setTheme(theme) {
  const config = themeMap[theme];
  if (!config) {
    createLine(`Unknown theme: ${theme}`, "error");
    return;
  }

  document.body.className = config.className;
  threatLevel.textContent = config.threat;
  signalStatus.textContent = config.signal;
  nodeCount.textContent = config.nodes;

  themeButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.theme === theme);
  });

  createLine(`Theme switched to ${theme}.`, "system");
}

async function exitSequence() {
  await printSequence(
    [
      "Closing secure tunnel...",
      "Scrubbing volatile memory...",
      "Disconnecting phantom nodes...",
      "Session terminated.",
    ],
    { className: "warning", stepDelay: 240 }
  );
}

async function handleCommand(rawCommand) {
  const command = rawCommand.trim();
  if (!command) return;

  createCommandLine(command);

  const lower = command.toLowerCase();
  const [base, ...rest] = lower.split(/\s+/);
  const argument = command.split(/\s+/).slice(1).join(" ");

  if (base === "clear") {
    clearTerminal();
    return;
  }

  if (base === "help") {
    showHelp();
    return;
  }

  busy = true;
  commandInput.disabled = true;

  try {
    switch (base) {
      case "scan":
        await runScan();
        break;
      case "hack":
        await runHack();
        break;
      case "trace":
        await runTrace();
        break;
      case "crack":
        if (rest.join(" ") === "password") {
          await runCrackPassword();
        } else {
          createLine("Usage: crack password", "error");
        }
        break;
      case "ls":
        listDirectory();
        break;
      case "cd":
        changeDirectory(argument);
        break;
      case "cat":
        catFile(argument);
        break;
      case "status":
        showStatus();
        break;
      case "theme":
        setTheme(rest[0]);
        break;
      case "exit":
        await exitSequence();
        break;
      default:
        createLine(`Unknown command: ${command}`, "error");
        createLine("Type 'help' to see what this simulator can do.", "dim");
        break;
    }
  } finally {
    busy = false;
    commandInput.disabled = false;
    commandInput.focus();
    scrollTerminal();
  }
}

async function bootSequence() {
  clearTerminal();
  systemStatus.textContent = "STATUS: BOOTING";

  await printSequence(
    [
      "Initializing system...",
      "Connecting to secure network...",
      "Decrypting modules...",
      "Mounting breach console...",
      "Establishing command shell...",
    ],
    { className: "system", stepDelay: 340, randomExtraDelay: 120 }
  );

  createGlitchLine("ACCESS GRANTED");
  createLine("Type 'help' to explore the simulator.", "warning");
  systemStatus.textContent = "STATUS: ONLINE";
  booted = true;
  busy = false;
  commandInput.disabled = false;
  commandInput.focus();
}

function setupThemes() {
  themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (busy) return;
      setTheme(button.dataset.theme);
    });
  });
}

function setupQuickCommands() {
  quickCommandButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      if (busy) return;
      commandInput.value = button.dataset.command;
      await handleCommand(button.dataset.command);
      commandInput.value = "";
    });
  });
}

function setupForm() {
  terminalForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy) return;
    const command = commandInput.value;
    commandInput.value = "";
    await handleCommand(command);
  });
}

function startMatrixRain() {
  const canvas = document.getElementById("matrix-rain");
  const context = canvas.getContext("2d");
  const charset = "01ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&*+-";
  let columns = [];
  let fontSize = 16;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Array(Math.ceil(canvas.width / fontSize)).fill(0);
  }

  function draw() {
    context.fillStyle = "rgba(0, 0, 0, 0.08)";
    context.fillRect(0, 0, canvas.width, canvas.height);

    const accent = getComputedStyle(document.body).getPropertyValue("--accent").trim() || "#47ff87";
    context.fillStyle = accent;
    context.font = `${fontSize}px Space Mono`;

    columns.forEach((y, index) => {
      const char = charset[Math.floor(Math.random() * charset.length)];
      const x = index * fontSize;
      context.fillText(char, x, y);

      if (y > canvas.height + Math.random() * 400) {
        columns[index] = 0;
      } else {
        columns[index] = y + fontSize;
      }
    });

    window.requestAnimationFrame(draw);
  }

  window.addEventListener("resize", resize);
  resize();
  draw();
}

function init() {
  updatePathUI();
  commandInput.disabled = true;
  setupThemes();
  setupQuickCommands();
  setupForm();
  startMatrixRain();
  bootSequence();
}

init();
