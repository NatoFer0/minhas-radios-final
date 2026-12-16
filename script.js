/* ==========================================
   CONSTANTES E CONFIGURAÇÕES
========================================== */

const PLAYLIST_URL =
    "https://gist.githubusercontent.com/NatoFer0/c5174eb31972b0fddbb5e4bb460f0bc2/raw/radios.m3u";

const RECORDER_WORKER_URL =
    "https://radios-rec.renatofernandes-2010.workers.dev";

const STORAGE_KEYS = {
    THEME: "minhasRadios_tema",
    RECENT: "minhasRadios_ouvidasRecentemente",
    POPULAR: "minhasRadios_maisEscutadas",
    VOLUME: "minhasRadios_volume",
    FAVORITES: "minhasRadios_favoritos",
    TIME: "minhasRadios_tempoEscuta",
    COLLAPSED: "minhasRadios_categoriasRecolhidas",
    CARD_ORDER: "minhasRadios_ordemCards",
    GROUPS: "minhasRadios_grupos"
};

const LISTEN_TIME_REQUIRED = 5 * 60 * 1000; // 5 minutos
const LISTEN_CHECK_INTERVAL = 30 * 1000;    // verifica a cada 30s
const MAX_HISTORY_ITEMS = 5;
const MAX_TIME_ITEMS = 10;
const TIME_STORAGE_LIMIT = 20;

const RECONNECT_MAX_ATTEMPTS = 10;
const RECONNECT_DELAY_MS = 5000;

const TOUCH_DRAG_DELAY_MS = 300;

const THEMES = [
    { name: "original", icon: "◈", label: "Tema Original" },
    { name: "claro", icon: "☀️", label: "Tema Claro" },
    { name: "eclipse", icon: "🌘", label: "Tema Eclipse" },
    { name: "escuro", icon: "🌑", label: "Tema Escuro" }
];

const CATEGORY_ICONS = {
    "Brasil": '<img src="https://flagcdn.io/flags/4x3/br.svg" alt="Brasil">',
    "Argentina": '<img src="https://flagcdn.io/flags/4x3/ar.svg" alt="Argentina">',
    "Uruguai": '<img src="https://flagcdn.io/flags/4x3/uy.svg" alt="Uruguai">',
    "Uruguay": '<img src="https://flagcdn.io/flags/4x3/uy.svg" alt="Uruguay">',
    "Chile": '<img src="https://flagcdn.io/flags/4x3/cl.svg" alt="Chile">',
    "Paraguai": '<img src="https://flagcdn.io/flags/4x3/py.svg" alt="Paraguai">',
    "Paraguay": '<img src="https://flagcdn.io/flags/4x3/py.svg" alt="Paraguay">',
    "México": '<img src="https://flagcdn.io/flags/4x3/mx.svg" alt="México">',
    "Mexico": '<img src="https://flagcdn.io/flags/4x3/mx.svg" alt="Mexico">',
    "Colômbia": '<img src="https://flagcdn.io/flags/4x3/co.svg" alt="Colômbia">',
    "Colombia": '<img src="https://flagcdn.io/flags/4x3/co.svg" alt="Colombia">',
    "Peru": '<img src="https://flagcdn.io/flags/4x3/pe.svg" alt="Peru">',
    "Estados Unidos": '<img src="https://flagcdn.io/flags/4x3/us.svg" alt="Estados Unidos">',
    "USA": '<img src="https://flagcdn.io/flags/4x3/us.svg" alt="USA">',
    "Noruega": '<img src="https://flagcdn.io/flags/4x3/no.svg" alt="Noruega">',
    "República Dominicana": '<img src="https://flagcdn.io/flags/4x3/do.svg" alt="República Dominicana">',
    "Republica Dominicana": '<img src="https://flagcdn.io/flags/4x3/do.svg" alt="Republica Dominicana">',
    "Equador": '<img src="https://flagcdn.io/flags/4x3/ec.svg" alt="Equador">',
    "Porto Rico": '<img src="https://flagcdn.io/flags/4x3/pr.svg" alt="Porto Rico">',
    "Alemanha": '<img src="https://flagcdn.io/flags/4x3/de.svg" alt="Alemanha">',
    "Bolívia": '<img src="https://flagcdn.io/flags/4x3/bo.svg" alt="Bolivia">',
    "França": '<img src="https://flagcdn.io/flags/4x3/fr.svg" alt="Franca">',
    "Russia": '<img src="https://flagcdn.io/flags/4x3/ru.svg" alt="Russia">',
    "Paquistão": '<img src="https://flagcdn.io/flags/4x3/pk.svg" alt="Paquistao">',
    "Turquia": '<img src="https://flagcdn.io/flags/4x3/tr.svg" alt="Turquia">',
    "Espanha": '<img src="https://flagcdn.io/flags/4x3/es.svg" alt="Espanha">',
    "Itália": '<img src="https://flagcdn.io/flags/4x3/it.svg" alt="Italia">',
    "Suiça": '<img src="https://flagcdn.io/flags/4x3/ch.svg" alt="Suica">',
    "Disney": "🏰",
    "Outras": "🌎"
};

const LIVE_BADGE_HTML = `
    <span class="player-live">
        <span class="radio-live-dot"></span>
        AO VIVO
    </span>
`;

const MEDIA_ICONS = {
    play: `<svg class="media-icon media-icon-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19 12z" fill="currentColor"/></svg>`,
    stop: `<svg class="media-icon media-icon-stop" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="1.2" fill="currentColor"/></svg>`,
    loading: `<svg class="media-icon media-icon-spinner" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="34 18"/></svg>`,
    prev: `<svg class="media-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="5.5" y="6" width="2.4" height="12" rx="0.8" fill="currentColor"/><path d="M18.5 6.2v11.6L8.8 12z" fill="currentColor"/></svg>`,
    next: `<svg class="media-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 6.2v11.6L15.2 12z" fill="currentColor"/><rect x="16.1" y="6" width="2.4" height="12" rx="0.8" fill="currentColor"/></svg>`,
    record: `<svg class="media-icon media-icon-rec" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6" fill="currentColor"/></svg>`,
    volumeOn: `<svg class="media-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.8L13 5v14l-5.2-4.5H4z" fill="currentColor"/><path d="M15.8 8.8a4.8 4.8 0 0 1 0 6.4M18.4 6.2a8.4 8.4 0 0 1 0 11.6" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>`,
    volumeMuted: `<svg class="media-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.8L13 5v14l-5.2-4.5H4z" fill="currentColor"/><path d="M16 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/></svg>`
};

/* ==========================================
   ELEMENTOS DO DOM
========================================== */

const audioPlayer = document.getElementById("audioPlayer");
const radioApp = document.getElementById("radioApp");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const tabPrincipal = document.getElementById("tabPrincipal");
const tabGrupos = document.getElementById("tabGrupos");
const groupsTabCount = document.getElementById("groupsTabCount");
const playerExpandArea = document.getElementById("playerExpandArea");
const currentStation = document.getElementById("currentStation");
const playerStatus = document.getElementById("playerStatus");
const playerStationIcon = document.querySelector(".player-station-icon");
const playPauseButton = document.getElementById("playPauseButton");
const muteButton = document.getElementById("muteButton");
const volumeControl = document.getElementById("volumeControl");
const volumeValue = document.getElementById("volumeValue");
const recentButton = document.getElementById("recentButton");
const recentDropdown = document.getElementById("recentDropdown");
const popularButton = document.getElementById("popularButton");
const popularDropdown = document.getElementById("popularDropdown");
const timeButton = document.getElementById("timeButton");
const timeDropdown = document.getElementById("timeDropdown");
const themeButton = document.getElementById("themeButton");
const randomButton = document.getElementById("randomButton");

// Elementos da Modal Player em Tela Cheia
const playerModal = document.getElementById("playerModal");
const modalDateTime = document.getElementById("modalDateTime");
const modalSleepButton = document.getElementById("modalSleepButton");
const sleepTimerDropdown = document.getElementById("sleepTimerDropdown");
const sleepTimerCancel = document.getElementById("sleepTimerCancel");
const modalRandomButton = document.getElementById("modalRandomButton");
const modalThemeButton = document.getElementById("modalThemeButton");
const modalCloseButton = document.getElementById("modalCloseButton");
const modalArtwork = document.getElementById("modalArtwork");
const modalNameWrapper = document.getElementById("modalNameWrapper");
const modalStationName = document.getElementById("modalStationName");
const modalStationCategory = document.getElementById("modalStationCategory");
const modalFavoriteButton = document.getElementById("modalFavoriteButton");
const modalStatus = document.getElementById("modalStatus");
const modalRecordTimer = document.getElementById("modalRecordTimer");
const modalPrevButton = document.getElementById("modalPrevButton");
const modalPlayPauseButton = document.getElementById("modalPlayPauseButton");
const modalNextButton = document.getElementById("modalNextButton");
const modalRecordButton = document.getElementById("modalRecordButton");
const modalMuteButton = document.getElementById("modalMuteButton");
const modalVolumeControl = document.getElementById("modalVolumeControl");
const modalVolumeValue = document.getElementById("modalVolumeValue");

// Elementos da Modal de Grupos
const groupAssignModal = document.getElementById("groupAssignModal");
const groupAssignRadioName = document.getElementById("groupAssignRadioName");
const groupAssignClose = document.getElementById("groupAssignClose");
const groupAssignList = document.getElementById("groupAssignList");
const groupQuickCreateForm = document.getElementById("groupQuickCreateForm");
const groupQuickCreateInput = document.getElementById("groupQuickCreateInput");
const groupQuickCreateError = document.getElementById("groupQuickCreateError");

// Elementos da Modal de Diálogo de Grupos (Criar / Renomear / Apagar)
const groupDialogModal = document.getElementById("groupDialogModal");
const groupDialogTitle = document.getElementById("groupDialogTitle");
const groupDialogClose = document.getElementById("groupDialogClose");
const groupDialogForm = document.getElementById("groupDialogForm");
const groupDialogMessage = document.getElementById("groupDialogMessage");
const groupDialogInput = document.getElementById("groupDialogInput");
const groupDialogError = document.getElementById("groupDialogError");
const groupDialogCancel = document.getElementById("groupDialogCancel");
const groupDialogConfirm = document.getElementById("groupDialogConfirm");

/* ==========================================
   UTILITÁRIOS DE ARMAZENAMENTO E SEGURANÇA
========================================== */

function loadFromStorage(key, fallback) {
    try {
        const stored = localStorage.getItem(key);
        return stored !== null ? JSON.parse(stored) : fallback;
    } catch (error) {
        console.warn(`Erro ao ler ${key} do localStorage:`, error);
        return fallback;
    }
}

function saveToStorage(key, value) {
    try {
        const serialized = typeof value === "string" ? value : JSON.stringify(value);
        localStorage.setItem(key, serialized);
    } catch (error) {
        console.warn(`Erro ao salvar ${key} no localStorage:`, error);
    }
}

function escapeHTML(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

/* ==========================================
   IMAGENS DAS RÁDIOS (PASTA LOCAL imagens/)
========================================== */

function getRadioImagePath(name) {
    const slug = String(name)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

    return `imagens/${slug}.png`;
}

function renderStationIcon(container, radio, fallbackEmoji) {
    if (!container) return;

    container.innerHTML = "";

    if (!radio) {
        container.textContent = fallbackEmoji;
        return;
    }

    const img = document.createElement("img");
    img.src = getRadioImagePath(radio.name);
    img.alt = radio.name;
    img.loading = "lazy";
    img.draggable = false;

    img.addEventListener("error", () => {
        container.textContent = fallbackEmoji;
    });

    container.appendChild(img);
}

/* ==========================================
   FORMATAÇÃO DE TEMPO
========================================== */

function formatTime(totalSeconds) {
    const seconds = Math.floor(totalSeconds);

    if (seconds < 60) {
        return `${seconds}s`;
    }

    if (seconds < 3600) {
        return `${Math.floor(seconds / 60)}min`;
    }

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);

    return minutes > 0 ? `${hours}h ${minutes}min` : `${hours}h`;
}

function formatCountdown(totalSeconds) {
    const safeSeconds = Math.max(0, Math.ceil(totalSeconds));
    const minutes = Math.floor(safeSeconds / 60);
    const seconds = safeSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

/* ==========================================
   ESTADO DA APLICAÇÃO
========================================== */

let currentThemeIndex = 0;
let radios = [];
let currentRadio = null;
let currentSort = "original";
let activeTab = "principal";
let previousVolume = Number(volumeControl.value);
let lastRandomUrl = null;
let assigningRadio = null;
let groupDialogState = { mode: null, groupId: null };

// 📶 Controle de reconexão (4G/5G)
let shouldBePlaying = false;
let hasPlayedSuccessfully = false;
let reconnectAttempts = 0;
let reconnectTimer = null;

// 🕒 Relógio da modal e Sleep Timer
let modalClockTimer = null;
let sleepTimerEndTime = null;
let sleepTimerInterval = null;

// 🔥 Mais ouvidas (baseado em timestamp)
let listeningStartTime = null;
let listeningRegistered = false;
let listeningCheckTimer = null;

// ⏱️ Tempo de escuta (baseado em timestamp)
let currentTrackingUrl = null;
let sessionStartTime = null;

// 🔀 Estado de Drag & Drop (PC e Touch)
let draggedCard = null;
let touchDragCard = null;
let touchDragTarget = null;
let touchLongPressTimer = null;
let touchStartX = 0;
let touchStartY = 0;

let recentRadios = loadFromStorage(STORAGE_KEYS.RECENT, []);
let popularRadios = loadFromStorage(STORAGE_KEYS.POPULAR, []);
let favoriteRadios = loadFromStorage(STORAGE_KEYS.FAVORITES, []);
let timeRadios = loadFromStorage(STORAGE_KEYS.TIME, []);
let collapsedCategories = loadFromStorage(STORAGE_KEYS.COLLAPSED, []);
let customCardOrder = loadFromStorage(STORAGE_KEYS.CARD_ORDER, {});
let customGroups = loadFromStorage(STORAGE_KEYS.GROUPS, []);

/* ==========================================
   ABAS (PRINCIPAL / GRUPOS)
========================================== */

function updateGroupsTabBadge() {
    if (!groupsTabCount) return;

    if (customGroups.length > 0) {
        groupsTabCount.textContent = customGroups.length;
        groupsTabCount.hidden = false;
    } else {
        groupsTabCount.hidden = true;
    }
}

function setActiveTab(tabName) {
    activeTab = tabName;

    const isPrincipal = tabName === "principal";

    if (tabPrincipal) {
        tabPrincipal.classList.toggle("active", isPrincipal);
        tabPrincipal.setAttribute("aria-selected", String(isPrincipal));
    }

    if (tabGrupos) {
        tabGrupos.classList.toggle("active", !isPrincipal);
        tabGrupos.setAttribute("aria-selected", String(!isPrincipal));
    }

    searchInput.placeholder = isPrincipal
        ? "Buscar uma rádio..."
        : "Buscar em meus grupos...";

    renderRadios(searchInput.value);
}

if (tabPrincipal) {
    tabPrincipal.addEventListener("click", () => setActiveTab("principal"));
}

if (tabGrupos) {
    tabGrupos.addEventListener("click", () => setActiveTab("grupos"));
}

/* ==========================================
   GRUPOS PERSONALIZADOS (CRUD E MODAL)
========================================== */

function saveGroups() {
    saveToStorage(STORAGE_KEYS.GROUPS, customGroups);
    updateGroupsTabBadge();
}

function getRadioGroupCount(radioUrl) {
    return customGroups.filter(group => Array.isArray(group.radios) && group.radios.includes(radioUrl)).length;
}

function validateGroupName(name, ignoreGroupId = null) {
    const cleanName = String(name || "").trim();

    if (!cleanName) {
        return { valid: false, error: "Digite um nome para o grupo." };
    }

    const duplicate = customGroups.some(
        group => group.id !== ignoreGroupId && group.name.toLowerCase() === cleanName.toLowerCase()
    );

    if (duplicate) {
        return { valid: false, error: `Já existe um grupo chamado "${cleanName}".` };
    }

    return { valid: true, cleanName };
}

function createGroup(name, initialRadioUrl = null) {
    const validation = validateGroupName(name);
    if (!validation.valid) {
        return { group: null, error: validation.error };
    }

    const newGroup = {
        id: `grp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        name: validation.cleanName,
        radios: initialRadioUrl ? [initialRadioUrl] : []
    };

    customGroups.push(newGroup);
    saveGroups();
    return { group: newGroup, error: null };
}

function updateBodyModalLock() {
    const anyModalOpen = Boolean(
        (playerModal && playerModal.classList.contains("open")) ||
        (groupAssignModal && groupAssignModal.classList.contains("open")) ||
        (groupDialogModal && groupDialogModal.classList.contains("open"))
    );

    document.body.classList.toggle("modal-open", anyModalOpen);
}

function setGroupDialogError(message) {
    if (!groupDialogError) return;

    if (message) {
        groupDialogError.textContent = message;
        groupDialogError.hidden = false;
    } else {
        groupDialogError.textContent = "";
        groupDialogError.hidden = true;
    }
}

function setQuickCreateError(message) {
    if (!groupQuickCreateError) return;

    if (message) {
        groupQuickCreateError.textContent = message;
        groupQuickCreateError.hidden = false;
    } else {
        groupQuickCreateError.textContent = "";
        groupQuickCreateError.hidden = true;
    }
}

function openGroupDialog(mode, groupId = null) {
    if (!groupDialogModal) return;

    const targetGroup = groupId ? customGroups.find(g => g.id === groupId) : null;
    if ((mode === "rename" || mode === "delete") && !targetGroup) return;

    groupDialogState = { mode, groupId };
    setGroupDialogError("");
    groupDialogConfirm.classList.remove("group-danger-btn");

    if (mode === "create") {
        groupDialogTitle.textContent = "Criar grupo";
        groupDialogMessage.hidden = true;
        groupDialogMessage.textContent = "";
        groupDialogInput.hidden = false;
        groupDialogInput.value = "";
        groupDialogInput.placeholder = "Ex: Sertanejo, Caminhada...";
        groupDialogConfirm.textContent = "Criar grupo";
    } else if (mode === "rename") {
        groupDialogTitle.textContent = "Renomear grupo";
        groupDialogMessage.hidden = true;
        groupDialogMessage.textContent = "";
        groupDialogInput.hidden = false;
        groupDialogInput.value = targetGroup.name;
        groupDialogInput.placeholder = "Digite o novo nome...";
        groupDialogConfirm.textContent = "Salvar";
    } else if (mode === "delete") {
        groupDialogTitle.textContent = "Apagar grupo";
        groupDialogMessage.textContent = `Deseja apagar o grupo "${targetGroup.name}"? As rádios continuarão na aba Principal.`;
        groupDialogMessage.hidden = false;
        groupDialogInput.hidden = true;
        groupDialogInput.value = "";
        groupDialogConfirm.textContent = "Apagar";
        groupDialogConfirm.classList.add("group-danger-btn");
    }

    groupDialogModal.classList.add("open");
    groupDialogModal.setAttribute("aria-hidden", "false");
    updateBodyModalLock();

    requestAnimationFrame(() => {
        if (mode === "delete") {
            groupDialogConfirm.focus();
        } else {
            groupDialogInput.focus();
            if (mode === "rename") {
                groupDialogInput.select();
            }
        }
    });
}

function closeGroupDialog() {
    if (!groupDialogModal) return;

    groupDialogModal.classList.remove("open");
    groupDialogModal.setAttribute("aria-hidden", "true");
    groupDialogState = { mode: null, groupId: null };
    setGroupDialogError("");
    updateBodyModalLock();
}

function promptCreateGroup() {
    openGroupDialog("create");
}

function renameGroup(groupId) {
    openGroupDialog("rename", groupId);
}

function deleteGroup(groupId) {
    openGroupDialog("delete", groupId);
}

function performDeleteGroup(groupId) {
    customGroups = customGroups.filter(g => g.id !== groupId);

    const categoryKey = `group:${groupId}`;
    collapsedCategories = collapsedCategories.filter(key => key !== categoryKey);
    delete customCardOrder[categoryKey];

    saveToStorage(STORAGE_KEYS.COLLAPSED, collapsedCategories);
    saveToStorage(STORAGE_KEYS.CARD_ORDER, customCardOrder);
    saveGroups();
    renderRadios(searchInput.value);
}

if (groupDialogClose) {
    groupDialogClose.addEventListener("click", closeGroupDialog);
}

if (groupDialogCancel) {
    groupDialogCancel.addEventListener("click", closeGroupDialog);
}

if (groupDialogModal) {
    groupDialogModal.addEventListener("click", event => {
        if (event.target === groupDialogModal) {
            closeGroupDialog();
        }
    });
}

if (groupDialogInput) {
    groupDialogInput.addEventListener("input", () => {
        setGroupDialogError("");
    });
}

if (groupDialogForm) {
    groupDialogForm.addEventListener("submit", event => {
        event.preventDefault();

        const { mode, groupId } = groupDialogState;

        if (mode === "create") {
            const { group, error } = createGroup(groupDialogInput.value);
            if (error) {
                setGroupDialogError(error);
                groupDialogInput.focus();
                return;
            }
            if (group) {
                renderRadios(searchInput.value);
            }
            closeGroupDialog();
            return;
        }

        if (mode === "rename") {
            const targetGroup = customGroups.find(g => g.id === groupId);
            if (!targetGroup) {
                closeGroupDialog();
                return;
            }

            const validation = validateGroupName(groupDialogInput.value, groupId);
            if (!validation.valid) {
                setGroupDialogError(validation.error);
                groupDialogInput.focus();
                return;
            }

            if (validation.cleanName !== targetGroup.name) {
                targetGroup.name = validation.cleanName;
                saveGroups();
                renderRadios(searchInput.value);
            }

            closeGroupDialog();
            return;
        }

        if (mode === "delete") {
            if (groupId) {
                performDeleteGroup(groupId);
            }
            closeGroupDialog();
        }
    });
}

function toggleRadioInGroup(groupId, radioUrl) {
    const group = customGroups.find(g => g.id === groupId);
    if (!group) return;

    if (!Array.isArray(group.radios)) {
        group.radios = [];
    }

    const index = group.radios.indexOf(radioUrl);
    if (index === -1) {
        group.radios.push(radioUrl);
    } else {
        group.radios.splice(index, 1);
    }

    saveGroups();
    renderRadios(searchInput.value);
}

function renderGroupAssignList() {
    if (!groupAssignList || !assigningRadio) return;

    groupAssignList.innerHTML = "";

    if (!customGroups.length) {
        groupAssignList.innerHTML = `
            <div class="recent-empty">
                Você ainda não criou nenhum grupo. Crie o primeiro abaixo!
            </div>
        `;
        return;
    }

    customGroups.forEach(group => {
        const isChecked = Array.isArray(group.radios) && group.radios.includes(assigningRadio.url);
        const count = Array.isArray(group.radios) ? group.radios.length : 0;

        const item = document.createElement("label");
        item.className = "group-assign-item";
        item.innerHTML = `
            <span class="group-assign-label">
                <input type="checkbox" ${isChecked ? "checked" : ""}>
                <span class="group-assign-name">${escapeHTML(group.name)}</span>
            </span>
            <span class="group-assign-count">${count} ${count === 1 ? "rádio" : "rádios"}</span>
        `;

        const checkbox = item.querySelector("input");
        checkbox.addEventListener("change", () => {
            toggleRadioInGroup(group.id, assigningRadio.url);
            renderGroupAssignList();
        });

        groupAssignList.appendChild(item);
    });
}

function openGroupAssignModal(radio) {
    if (!groupAssignModal || !radio) return;

    assigningRadio = radio;
    if (groupAssignRadioName) {
        groupAssignRadioName.textContent = radio.name;
    }

    setQuickCreateError("");
    if (groupQuickCreateInput) {
        groupQuickCreateInput.value = "";
    }

    renderGroupAssignList();
    groupAssignModal.classList.add("open");
    groupAssignModal.setAttribute("aria-hidden", "false");
    updateBodyModalLock();
}

function closeGroupAssignModal() {
    if (!groupAssignModal) return;

    groupAssignModal.classList.remove("open");
    groupAssignModal.setAttribute("aria-hidden", "true");
    assigningRadio = null;
    setQuickCreateError("");
    updateBodyModalLock();
}

if (groupAssignClose) {
    groupAssignClose.addEventListener("click", closeGroupAssignModal);
}

if (groupAssignModal) {
    groupAssignModal.addEventListener("click", event => {
        if (event.target === groupAssignModal) {
            closeGroupAssignModal();
        }
    });
}

if (groupQuickCreateInput) {
    groupQuickCreateInput.addEventListener("input", () => {
        setQuickCreateError("");
    });
}

if (groupQuickCreateForm) {
    groupQuickCreateForm.addEventListener("submit", event => {
        event.preventDefault();
        if (!groupQuickCreateInput || !assigningRadio) return;

        const { group, error } = createGroup(groupQuickCreateInput.value, assigningRadio.url);
        if (error) {
            setQuickCreateError(error);
            groupQuickCreateInput.focus();
            return;
        }

        if (group) {
            groupQuickCreateInput.value = "";
            setQuickCreateError("");
            renderGroupAssignList();
            renderRadios(searchInput.value);
        }
    });
}

/* ==========================================
   SINCRONIZAÇÃO DE STATUS E BOTÕES (BARRA + MODAL)
========================================== */

function setPlayerStatusText(text) {
    playerStatus.textContent = text;
    if (modalStatus) {
        modalStatus.textContent = text;
    }
}

function setPlayerStatusHTML(html) {
    playerStatus.innerHTML = html;
    if (modalStatus) {
        modalStatus.innerHTML = html;
    }
}

function setPlayPauseIcon(state) {
    let iconKey = "play";
    let label = currentRadio ? "Reproduzir" : "Reproduzir última rádio";

    if (state === "stop" || state === "⏹") {
        iconKey = "stop";
        label = "Parar";
    } else if (state === "loading" || state === "⏳") {
        iconKey = "loading";
        label = "Conectando...";
    }

    const svg = MEDIA_ICONS[iconKey];

    playPauseButton.innerHTML = svg;
    playPauseButton.setAttribute("aria-label", label);
    playPauseButton.setAttribute("title", label);

    if (modalPlayPauseButton) {
        modalPlayPauseButton.innerHTML = svg;
        modalPlayPauseButton.setAttribute("aria-label", label);
        modalPlayPauseButton.setAttribute("title", label);
    }
}

/* ==========================================
   SLEEP TIMER (TEMPORIZADOR)
========================================== */

function closeSleepTimerDropdown() {
    if (!sleepTimerDropdown || !modalSleepButton) return;
    sleepTimerDropdown.classList.remove("open");
    modalSleepButton.setAttribute("aria-expanded", "false");
}

function updateSleepTimerUI() {
    if (!modalSleepButton) return;

    if (sleepTimerEndTime === null) {
        modalSleepButton.textContent = "⏰";
        modalSleepButton.classList.remove("active");
        modalSleepButton.title = "Temporizador (Sleep Timer)";
        modalSleepButton.setAttribute("aria-label", "Temporizador (Sleep Timer)");

        if (sleepTimerCancel) {
            sleepTimerCancel.hidden = true;
        }
        return;
    }

    const remainingSeconds = (sleepTimerEndTime - Date.now()) / 1000;
    const formatted = formatCountdown(remainingSeconds);

    modalSleepButton.textContent = `⏰ ${formatted}`;
    modalSleepButton.classList.add("active");
    modalSleepButton.title = `Desligando em ${formatted}`;
    modalSleepButton.setAttribute("aria-label", `Temporizador ativo: ${formatted}`);

    if (sleepTimerCancel) {
        sleepTimerCancel.hidden = false;
    }
}

function clearSleepTimer() {
    if (sleepTimerInterval !== null) {
        clearInterval(sleepTimerInterval);
        sleepTimerInterval = null;
    }

    sleepTimerEndTime = null;
    updateSleepTimerUI();
}

function checkSleepTimer() {
    if (sleepTimerEndTime === null) return;

    const remainingMs = sleepTimerEndTime - Date.now();

    if (remainingMs <= 0) {
        clearSleepTimer();
        if (currentRadio) {
            stopRadio("Temporizador finalizado.");
        }
        return;
    }

    updateSleepTimerUI();
}

function setSleepTimer(minutes) {
    clearSleepTimer();

    if (minutes <= 0) {
        return;
    }

    sleepTimerEndTime = Date.now() + minutes * 60 * 1000;
    updateSleepTimerUI();
    sleepTimerInterval = setInterval(checkSleepTimer, 1000);
}

if (modalSleepButton && sleepTimerDropdown) {
    modalSleepButton.addEventListener("click", event => {
        event.stopPropagation();
        const isOpen = sleepTimerDropdown.classList.contains("open");

        if (isOpen) {
            closeSleepTimerDropdown();
        } else {
            sleepTimerDropdown.classList.add("open");
            modalSleepButton.setAttribute("aria-expanded", "true");
        }
    });

    sleepTimerDropdown.querySelectorAll(".sleep-timer-option").forEach(option => {
        option.addEventListener("click", event => {
            event.stopPropagation();
            const minutes = Number(option.dataset.minutes);
            setSleepTimer(minutes);
            closeSleepTimerDropdown();
        });
    });
}

/* ==========================================
   MODAL PLAYER EM TELA CHEIA
========================================== */

function updateModalDateTime() {
    if (!modalDateTime) return;

    const now = new Date();
    const rawDate = now.toLocaleDateString("pt-BR", {
        weekday: "short",
        day: "2-digit",
        month: "short"
    });
    const datePart = rawDate.charAt(0).toUpperCase() + rawDate.slice(1);
    const timePart = now.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    });

    modalDateTime.innerHTML = `<span class="modal-date">${datePart}</span><span class="modal-datetime-sep" aria-hidden="true">•</span><span class="modal-time">${timePart}</span>`;
}

function startModalClock() {
    stopModalClock();
    updateModalDateTime();
    modalClockTimer = setInterval(updateModalDateTime, 1000);
}

function stopModalClock() {
    if (modalClockTimer !== null) {
        clearInterval(modalClockTimer);
        modalClockTimer = null;
    }
}

function updateModalMarquee() {
    if (!modalNameWrapper || !modalStationName) return;

    modalStationName.classList.remove("marquee");
    modalNameWrapper.classList.remove("scrolling");

    requestAnimationFrame(() => {
        if (modalStationName.scrollWidth > modalNameWrapper.clientWidth + 4) {
            modalNameWrapper.classList.add("scrolling");
            modalStationName.classList.add("marquee");
        }
    });
}

function updateModalFavoriteButton() {
    if (!modalFavoriteButton) return;

    if (!currentRadio) {
        modalFavoriteButton.classList.remove("favorited");
        modalFavoriteButton.textContent = "☆";
        modalFavoriteButton.title = "Favoritar rádio";
        modalFavoriteButton.setAttribute("aria-label", "Favoritar rádio");
        return;
    }

    const favorited = isFavorite(currentRadio);
    const favTitle = favorited ? "Desfavoritar rádio" : "Favoritar rádio";

    modalFavoriteButton.classList.toggle("favorited", favorited);
    modalFavoriteButton.textContent = favorited ? "★" : "☆";
    modalFavoriteButton.title = favTitle;
    modalFavoriteButton.setAttribute("aria-label", favTitle);
}

function syncModalWithRadio(radio) {
    if (!playerModal) return;

    if (!radio) {
        renderStationIcon(modalArtwork, null, "📻");
        modalStationName.textContent = "Nenhuma rádio selecionada";
        modalStationCategory.textContent = "—";
        updateModalFavoriteButton();
        updateModalMarquee();
        return;
    }

    const categoryName = radio.displayCategory || radio.category || "Outras";
    const categoryIcon = CATEGORY_ICONS[categoryName] || "🌎";

    renderStationIcon(modalArtwork, radio, "📻");
    modalStationName.textContent = radio.name;
    modalStationCategory.innerHTML = `
        <span class="modal-category-icon">${categoryIcon}</span>
        <span>${escapeHTML(categoryName)}</span>
    `;
    updateModalFavoriteButton();
    updateModalMarquee();
}

function openPlayerModal() {
    if (!playerModal || !currentRadio) return;

    syncModalWithRadio(currentRadio);
    playerModal.classList.add("open");
    playerModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    startModalClock();
    updateModalMarquee();
}

function closePlayerModal() {
    if (!playerModal) return;

    closeSleepTimerDropdown();
    playerModal.classList.remove("open");
    playerModal.setAttribute("aria-hidden", "true");
    updateBodyModalLock();
    stopModalClock();
}

function playAdjacentRadio(direction) {
    if (!radios.length) return;

    if (!currentRadio) {
        playRadio(radios[0]);
        return;
    }

    const currentIndex = radios.findIndex(r => r.url === currentRadio.url);
    if (currentIndex === -1) {
        playRadio(radios[0]);
        return;
    }

    const nextIndex = (currentIndex + direction + radios.length) % radios.length;
    playRadio(radios[nextIndex]);
}

if (modalCloseButton) {
    modalCloseButton.addEventListener("click", closePlayerModal);
}

if (playerExpandArea) {
    playerExpandArea.addEventListener("click", () => {
        if (currentRadio) {
            openPlayerModal();
        }
    });
}

if (modalFavoriteButton) {
    modalFavoriteButton.addEventListener("click", () => {
        if (currentRadio) {
            toggleFavorite(currentRadio);
        }
    });
}

if (modalRandomButton) {
    modalRandomButton.addEventListener("click", () => {
        if (!radios.length) return;

        modalRandomButton.classList.add("rolling");
        setTimeout(() => modalRandomButton.classList.remove("rolling"), 600);

        const randomRadio = pickRandomRadio();
        if (randomRadio) {
            playRadio(randomRadio);
        }
    });
}

if (modalPrevButton) {
    modalPrevButton.addEventListener("click", () => playAdjacentRadio(-1));
}

if (modalNextButton) {
    modalNextButton.addEventListener("click", () => playAdjacentRadio(1));
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        if (groupDialogModal && groupDialogModal.classList.contains("open")) {
            closeGroupDialog();
            return;
        }

        if (groupAssignModal && groupAssignModal.classList.contains("open")) {
            closeGroupAssignModal();
            return;
        }

        if (playerModal && playerModal.classList.contains("open")) {
            if (sleepTimerDropdown && sleepTimerDropdown.classList.contains("open")) {
                closeSleepTimerDropdown();
            } else {
                closePlayerModal();
            }
        }
    }
});

window.addEventListener("resize", () => {
    if (playerModal && playerModal.classList.contains("open")) {
        updateModalMarquee();
    }
});

/* ==========================================
   GERENCIAMENTO DE TEMAS
========================================== */

function applyTheme(themeIndex) {
    const theme = THEMES[themeIndex];

    document.documentElement.setAttribute("data-theme", theme.name);
    themeButton.textContent = theme.icon;
    themeButton.setAttribute("aria-label", theme.label);
    themeButton.setAttribute("title", theme.label);

    if (modalThemeButton) {
        modalThemeButton.textContent = theme.icon;
        modalThemeButton.setAttribute("aria-label", theme.label);
        modalThemeButton.setAttribute("title", theme.label);
    }

    currentThemeIndex = themeIndex;
    saveToStorage(STORAGE_KEYS.THEME, theme.name);
}

function loadSavedTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME);
    const savedIndex = THEMES.findIndex(theme => theme.name === savedTheme);

    applyTheme(savedIndex !== -1 ? savedIndex : 0);
}

function cycleTheme() {
    const nextIndex = (currentThemeIndex + 1) % THEMES.length;
    applyTheme(nextIndex);
}

themeButton.addEventListener("click", cycleTheme);

if (modalThemeButton) {
    modalThemeButton.addEventListener("click", cycleTheme);
}

/* ==========================================
   RÁDIO ALEATÓRIA (DADO 🎲)
========================================== */

function pickRandomRadio() {
    if (!radios.length) return null;

    if (radios.length === 1) return radios[0];

    let chosen;
    let attempts = 0;

    do {
        const index = Math.floor(Math.random() * radios.length);
        chosen = radios[index];
        attempts++;
    } while (chosen.url === lastRandomUrl && attempts < 10);

    lastRandomUrl = chosen.url;
    return chosen;
}

randomButton.addEventListener("click", () => {
    if (!radios.length) {
        setPlayerStatusText("Aguarde o carregamento das rádios...");
        return;
    }

    randomButton.classList.add("rolling");
    setTimeout(() => randomButton.classList.remove("rolling"), 600);

    const randomRadio = pickRandomRadio();

    if (randomRadio) {
        playRadio(randomRadio);
    }
});

/* ==========================================
   INICIALIZAÇÃO
========================================== */

document.addEventListener("DOMContentLoaded", () => {
    loadSavedTheme();
    updateGroupsTabBadge();

    const savedVolume = localStorage.getItem(STORAGE_KEYS.VOLUME);
    const initialVolume = savedVolume !== null
        ? Number(savedVolume)
        : Number(volumeControl.value);

    previousVolume = initialVolume > 0 ? initialVolume : 0.8;
    applyVolume(initialVolume, false);

    renderRecentDropdown();
    renderPopularDropdown();
    renderTimeDropdown();
    loadPlaylist();

    // Verificação periódica do requisito de 5min (backup para aba sempre visível)
    listeningCheckTimer = setInterval(checkListeningRequirement, LISTEN_CHECK_INTERVAL);
});

/* ==========================================
   CARREGAR E INTERPRETAR PLAYLIST (M3U)
========================================== */

async function loadPlaylist() {
    try {
        showLoading();

        const response = await fetch(PLAYLIST_URL, { cache: "no-cache" });

        if (!response.ok) {
            throw new Error(`Erro HTTP ${response.status}`);
        }

        const playlistText = await response.text();
        parseM3U(playlistText);

        if (!radios.length) {
            throw new Error("Nenhuma rádio encontrada.");
        }

        renderRadios();
    } catch (error) {
        console.error("Erro ao carregar playlist:", error);
        showError();
    }
}

function parseM3U(text) {
    const lines = text.split(/\r?\n/);
    let currentRadioData = null;

    radios = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();

        if (!line) continue;

        if (line.startsWith("#EXTINF:")) {
            const commaPosition = line.indexOf(",");
            const name = commaPosition !== -1
                ? line.substring(commaPosition + 1).trim()
                : "Rádio sem nome";

            currentRadioData = {
                name,
                category: "Outras",
                displayCategory: "Outras",
                url: ""
            };
            continue;
        }

        if (line.startsWith("#EXTGRP:")) {
            if (currentRadioData) {
                const category = line.substring(8).trim() || "Outras";
                currentRadioData.category = category;
                currentRadioData.displayCategory = category;
            }
            continue;
        }

        if (!line.startsWith("#") && currentRadioData) {
            currentRadioData.url = line;

            if (currentRadioData.name.toLowerCase().includes("disney")) {
                currentRadioData.displayCategory = "Disney";
            }

            if (!currentRadioData.displayCategory || !currentRadioData.displayCategory.trim()) {
                currentRadioData.displayCategory = "Outras";
            }

            radios.push(currentRadioData);
            currentRadioData = null;
        }
    }
}

/* ==========================================
   CATEGORIAS EXPANSÍVEIS E ORDEM DOS CARDS
========================================== */

function toggleCategoryCollapse(categoryKey, sectionEl) {
    const isNowCollapsed = sectionEl.classList.toggle("collapsed");
    const index = collapsedCategories.indexOf(categoryKey);

    if (isNowCollapsed && index === -1) {
        collapsedCategories.push(categoryKey);
    } else if (!isNowCollapsed && index !== -1) {
        collapsedCategories.splice(index, 1);
    }

    const titleEl = sectionEl.querySelector(".category-title");
    if (titleEl) {
        titleEl.setAttribute("aria-expanded", String(!isNowCollapsed));
    }

    saveToStorage(STORAGE_KEYS.COLLAPSED, collapsedCategories);
}

function applyCustomOrder(categoryKey, radioList) {
    const savedOrder = customCardOrder[categoryKey];
    if (!Array.isArray(savedOrder) || !savedOrder.length) {
        return radioList;
    }

    const orderMap = new Map();
    savedOrder.forEach((url, index) => orderMap.set(url, index));

    return [...radioList].sort((a, b) => {
        const indexA = orderMap.has(a.url) ? orderMap.get(a.url) : Number.MAX_SAFE_INTEGER;
        const indexB = orderMap.has(b.url) ? orderMap.get(b.url) : Number.MAX_SAFE_INTEGER;
        return indexA - indexB;
    });
}

function saveCategoryOrder(categoryKey, gridElement) {
    if (!gridElement) return;

    const orderedUrls = Array.from(gridElement.querySelectorAll(".radio-card"))
        .map(card => card.dataset.url)
        .filter(Boolean);

    customCardOrder[categoryKey] = orderedUrls;
    saveToStorage(STORAGE_KEYS.CARD_ORDER, customCardOrder);
}

function moveCardInGrid(sourceCard, targetCard) {
    if (!sourceCard || !targetCard || sourceCard === targetCard) return;

    const grid = sourceCard.parentElement;
    if (!grid || grid !== targetCard.parentElement) return;

    const cards = Array.from(grid.children);
    const sourceIndex = cards.indexOf(sourceCard);
    const targetIndex = cards.indexOf(targetCard);

    if (sourceIndex < targetIndex) {
        grid.insertBefore(sourceCard, targetCard.nextSibling);
    } else {
        grid.insertBefore(sourceCard, targetCard);
    }

    saveCategoryOrder(grid.dataset.category, grid);
}

function clearTouchDragState() {
    if (touchLongPressTimer !== null) {
        clearTimeout(touchLongPressTimer);
        touchLongPressTimer = null;
    }

    if (touchDragCard) {
        touchDragCard.classList.remove("dragging");
        touchDragCard = null;
    }

    if (touchDragTarget) {
        touchDragTarget.classList.remove("drag-over");
        touchDragTarget = null;
    }
}

/* ==========================================
   FAVORITOS
========================================== */

function isFavorite(radio) {
    return favoriteRadios.includes(radio.url);
}

function toggleFavorite(radio) {
    const index = favoriteRadios.indexOf(radio.url);

    if (index === -1) {
        favoriteRadios.push(radio.url);
    } else {
        favoriteRadios.splice(index, 1);
    }

    saveToStorage(STORAGE_KEYS.FAVORITES, favoriteRadios);
    renderRadios(searchInput.value);
    updateModalFavoriteButton();
}

/* ==========================================
   HISTÓRICO E RANKING (RECENTES E POPULARES)
========================================== */

function addToRecent(radio) {
    recentRadios = recentRadios.filter(item => item.url !== radio.url);

    recentRadios.unshift({
        name: radio.name,
        url: radio.url
    });

    recentRadios = recentRadios.slice(0, MAX_HISTORY_ITEMS);
    saveToStorage(STORAGE_KEYS.RECENT, recentRadios);
    renderRecentDropdown();
}

/* ==========================================
   🔥 MAIS OUVIDAS
   Baseado em Date.now() para resistir ao throttling
========================================== */

function startListeningCounter(radio) {
    stopListeningCounter();

    listeningStartTime = Date.now();
    listeningRegistered = false;
}

function stopListeningCounter() {
    checkListeningRequirement();

    listeningStartTime = null;
    listeningRegistered = false;
}

function checkListeningRequirement() {
    if (listeningRegistered) return;
    if (!currentRadio || audioPlayer.paused) return;
    if (listeningStartTime === null) return;

    const elapsed = Date.now() - listeningStartTime;

    if (elapsed >= LISTEN_TIME_REQUIRED) {
        registerRadioListen(currentRadio);
        listeningRegistered = true;
    }
}

function registerRadioListen(radio) {
    if (!radio) return;

    const existing = popularRadios.find(item => item.url === radio.url);

    if (existing) {
        existing.count += 1;
    } else {
        popularRadios.push({
            name: radio.name,
            url: radio.url,
            count: 1
        });
    }

    popularRadios.sort((a, b) => b.count - a.count);
    popularRadios = popularRadios.slice(0, MAX_HISTORY_ITEMS);

    saveToStorage(STORAGE_KEYS.POPULAR, popularRadios);
    renderPopularDropdown();
}

/* ==========================================
   ⏱️ TEMPO DE ESCUTA
   Baseado em Date.now() para resistir ao throttling
========================================== */

function startTimeTracking(radio) {
    stopTimeTracking();

    currentTrackingUrl = radio.url;
    sessionStartTime = Date.now();
}

function stopTimeTracking() {
    if (!currentTrackingUrl || sessionStartTime === null) {
        currentTrackingUrl = null;
        sessionStartTime = null;
        return;
    }

    const elapsedSeconds = Math.floor((Date.now() - sessionStartTime) / 1000);

    if (elapsedSeconds > 0) {
        saveTimeToStorage(currentTrackingUrl, elapsedSeconds);
    }

    currentTrackingUrl = null;
    sessionStartTime = null;
}

function saveTimeToStorage(url, seconds) {
    const existing = timeRadios.find(item => item.url === url);

    if (existing) {
        existing.seconds += seconds;
    } else {
        const radio = radios.find(r => r.url === url);
        if (radio) {
            timeRadios.push({
                name: radio.name,
                url: radio.url,
                seconds: seconds
            });
        } else {
            return;
        }
    }

    timeRadios.sort((a, b) => b.seconds - a.seconds);
    timeRadios = timeRadios.slice(0, TIME_STORAGE_LIMIT);

    saveToStorage(STORAGE_KEYS.TIME, timeRadios);
    renderTimeDropdown();
}

// Salva tudo ao fechar/navegar para fora da aba
window.addEventListener("beforeunload", () => {
    checkListeningRequirement();
    stopTimeTracking();
});

// Reforço: salva quando a aba fica oculta e revalida ao voltar
document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
        checkListeningRequirement();
        stopTimeTracking();

        if (currentRadio && !audioPlayer.paused) {
            startTimeTracking(currentRadio);
        }
    } else {
        checkListeningRequirement();
        checkSleepTimer();
        if (isRecording) {
            updateRecordElapsedUI();
        }
    }
});

/* ==========================================
   RENDERIZAÇÃO DOS DROPDOWNS
========================================== */

function renderPopularDropdown() {
    popularDropdown.innerHTML = "";

    if (!popularRadios.length) {
        popularDropdown.innerHTML = `
            <div class="recent-empty">
                Nenhuma rádio ranqueada ainda.
            </div>
        `;
        return;
    }

    popularRadios.forEach((radio, index) => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "recent-item";
        item.title = `Tocar ${radio.name}`;

        const listenLabel = radio.count === 1 ? "escuta" : "escutas";

        item.innerHTML = `
            <span class="popular-position">${index + 1}º</span>
            <span class="recent-item-info">
                <span class="recent-item-name">${escapeHTML(radio.name)}</span>
                <span class="recent-item-category">${radio.count} ${listenLabel}</span>
            </span>
            <span class="recent-item-play">${MEDIA_ICONS.play}</span>
        `;

        item.addEventListener("click", event => {
            event.stopPropagation();

            const foundRadio = radios.find(r => r.url === radio.url);
            if (foundRadio) {
                playRadio(foundRadio);
            }

            closeAllDropdowns();
        });

        popularDropdown.appendChild(item);
    });
}

function renderTimeDropdown() {
    timeDropdown.innerHTML = "";

    if (!timeRadios.length) {
        timeDropdown.innerHTML = `
            <div class="recent-empty">
                Nenhuma rádio com tempo registrado ainda.
            </div>
        `;
        return;
    }

    timeRadios.slice(0, MAX_TIME_ITEMS).forEach((radio, index) => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "recent-item";
        item.title = `Tocar ${radio.name}`;

        item.innerHTML = `
            <span class="popular-position">${index + 1}º</span>
            <span class="recent-item-info">
                <span class="recent-item-name">${escapeHTML(radio.name)}</span>
                <span class="recent-item-category">${formatTime(radio.seconds)}</span>
            </span>
            <span class="recent-item-play">${MEDIA_ICONS.play}</span>
        `;

        item.addEventListener("click", event => {
            event.stopPropagation();

            const foundRadio = radios.find(r => r.url === radio.url);
            if (foundRadio) {
                playRadio(foundRadio);
            }

            closeAllDropdowns();
        });

        timeDropdown.appendChild(item);
    });
}

function renderRecentDropdown() {
    recentDropdown.innerHTML = "";

    if (!recentRadios.length) {
        recentDropdown.innerHTML = `
            <div class="recent-empty">
                Nenhuma rádio ouvida recentemente.
            </div>
        `;
        return;
    }

    recentRadios.forEach(radio => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "recent-item";
        item.title = `Tocar ${radio.name}`;

        item.innerHTML = `
            <span class="recent-item-info">
                <span class="recent-item-name">${escapeHTML(radio.name)}</span>
            </span>
            <span class="recent-item-play">${MEDIA_ICONS.play}</span>
        `;

        item.addEventListener("click", event => {
            event.stopPropagation();

            const foundRadio = radios.find(r => r.url === radio.url);
            if (foundRadio) {
                playRadio(foundRadio);
            }

            closeAllDropdowns();
        });

        recentDropdown.appendChild(item);
    });
}

/* ==========================================
   RENDERIZAÇÃO PRINCIPAL (PRINCIPAL E GRUPOS)
========================================== */

function renderRadios(filter = "") {
    if (activeTab === "grupos") {
        renderGroupsView(filter);
        return;
    }

    const query = filter.trim().toLowerCase();
    const isSearching = query.length > 0;

    const filteredRadios = radios.filter(radio => {
        const name = radio.name.toLowerCase();
        const category = (radio.displayCategory || radio.category || "Outras").toLowerCase();
        return name.includes(query) || category.includes(query);
    });

    if (!filteredRadios.length) {
        radioApp.innerHTML = `
            <div class="empty">
                <div class="empty-icon">🔎</div>
                <div>Nenhuma rádio encontrada.</div>
            </div>
        `;
        return;
    }

    const favoriteList = filteredRadios.filter(radio => isFavorite(radio));
    const categories = {};

    filteredRadios.forEach(radio => {
        const category = radio.displayCategory || radio.category || "Outras";
        if (!categories[category]) {
            categories[category] = [];
        }
        categories[category].push(radio);
    });

    radioApp.innerHTML = "";

    if (favoriteList.length > 0) {
        const favSection = createCategorySection(
            "Favoritos",
            "Favoritos",
            "⭐",
            favoriteList,
            "favorites-category",
            isSearching
        );
        radioApp.appendChild(favSection);
    }

    const categoryEntries = Object.entries(categories);

    if (currentSort === "az") {
        categoryEntries.sort((a, b) =>
            a[0].localeCompare(b[0], "pt-BR", { sensitivity: "base" })
        );
    } else if (currentSort === "za") {
        categoryEntries.sort((a, b) =>
            b[0].localeCompare(a[0], "pt-BR", { sensitivity: "base" })
        );
    }

    categoryEntries.forEach(([category, categoryRadios]) => {
        const icon = CATEGORY_ICONS[category] || "🌎";
        const section = createCategorySection(
            category,
            escapeHTML(category),
            icon,
            categoryRadios,
            "",
            isSearching
        );
        radioApp.appendChild(section);
    });
}

function renderGroupsView(filter = "") {
    const query = filter.trim().toLowerCase();
    const isSearching = query.length > 0;

    radioApp.innerHTML = "";

    const headerBar = document.createElement("div");
    headerBar.className = "groups-header-bar";
    headerBar.innerHTML = `
        <p class="groups-header-hint">
            Use o ícone + nos cards da aba Principal para adicionar rádios aos seus grupos.
        </p>
        <button type="button" class="group-primary-btn" id="newGroupBtn">
            Criar grupo
        </button>
    `;

    headerBar.querySelector("#newGroupBtn").addEventListener("click", promptCreateGroup);
    radioApp.appendChild(headerBar);

    if (!customGroups.length) {
        const emptyEl = document.createElement("div");
        emptyEl.className = "empty";
        emptyEl.innerHTML = `
            <div class="empty-icon">📁</div>
            <div>Você ainda não criou nenhum grupo.</div>
            <p>Crie grupos como Sertanejo, Caminhada ou Rock para organizar suas rádios do seu jeito.</p>
        `;
        radioApp.appendChild(emptyEl);
        return;
    }

    const radioMap = new Map(radios.map(r => [r.url, r]));
    let groupsToRender = [...customGroups];

    if (currentSort === "az") {
        groupsToRender.sort((a, b) =>
            a.name.localeCompare(b.name, "pt-BR", { sensitivity: "base" })
        );
    } else if (currentSort === "za") {
        groupsToRender.sort((a, b) =>
            b.name.localeCompare(a.name, "pt-BR", { sensitivity: "base" })
        );
    }

    let renderedCount = 0;

    groupsToRender.forEach(group => {
        const groupRadios = (Array.isArray(group.radios) ? group.radios : [])
            .map(url => radioMap.get(url))
            .filter(Boolean);

        const groupNameMatches = group.name.toLowerCase().includes(query);
        const matchingRadios = isSearching && !groupNameMatches
            ? groupRadios.filter(r =>
                r.name.toLowerCase().includes(query) ||
                (r.displayCategory || r.category || "").toLowerCase().includes(query)
            )
            : groupRadios;

        if (isSearching && !groupNameMatches && !matchingRadios.length) {
            return;
        }

        const section = createCategorySection(
            `group:${group.id}`,
            escapeHTML(group.name),
            "📁",
            matchingRadios,
            "custom-group-category",
            isSearching,
            group.id
        );

        radioApp.appendChild(section);
        renderedCount += 1;
    });

    if (renderedCount === 0) {
        const emptyEl = document.createElement("div");
        emptyEl.className = "empty";
        emptyEl.innerHTML = `
            <div class="empty-icon">🔎</div>
            <div>Nenhum grupo ou rádio encontrado para essa busca.</div>
        `;
        radioApp.appendChild(emptyEl);
    }
}

function createCategorySection(
    categoryKey,
    titleHTML,
    iconHTML,
    radioList,
    extraClass = "",
    isSearching = false,
    customGroupId = null
) {
    const section = document.createElement("section");
    const isCollapsed = !isSearching && collapsedCategories.includes(categoryKey);

    section.className = `category ${extraClass} ${isCollapsed ? "collapsed" : ""}`.trim();

    section.innerHTML = `
        <div
            class="category-title"
            role="button"
            tabindex="0"
            aria-expanded="${String(!isCollapsed)}"
            title="Expandir ou recolher categoria"
        >
            <span class="category-arrow" aria-hidden="true">▾</span>
            <span>${iconHTML}</span>
            <span>${titleHTML}</span>
            <span class="category-count">${radioList.length}</span>
            ${customGroupId ? `
                <span class="category-actions">
                    <button
                        type="button"
                        class="category-action-btn rename-btn"
                        title="Renomear grupo"
                        aria-label="Renomear grupo"
                    >✏️</button>
                    <button
                        type="button"
                        class="category-action-btn delete-btn"
                        title="Apagar grupo"
                        aria-label="Apagar grupo"
                    >🗑️</button>
                </span>
            ` : ""}
        </div>
        ${radioList.length
            ? `<div class="radio-grid"></div>`
            : `<div class="group-empty-inline">Nenhuma rádio neste grupo ainda. Clique em + em qualquer rádio para adicionar.</div>`
        }
    `;

    const titleEl = section.querySelector(".category-title");
    titleEl.addEventListener("click", event => {
        if (event.target.closest(".category-actions")) return;
        toggleCategoryCollapse(categoryKey, section);
    });

    titleEl.addEventListener("keydown", event => {
        if (event.target.closest(".category-actions")) return;
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleCategoryCollapse(categoryKey, section);
        }
    });

    if (customGroupId) {
        const renameBtn = section.querySelector(".rename-btn");
        const deleteBtn = section.querySelector(".delete-btn");

        if (renameBtn) {
            renameBtn.addEventListener("click", event => {
                event.stopPropagation();
                renameGroup(customGroupId);
            });
        }

        if (deleteBtn) {
            deleteBtn.addEventListener("click", event => {
                event.stopPropagation();
                deleteGroup(customGroupId);
            });
        }
    }

    const grid = section.querySelector(".radio-grid");
    if (grid) {
        grid.dataset.category = categoryKey;

        const orderedList = applyCustomOrder(categoryKey, radioList);
        orderedList.forEach(radio => {
            grid.appendChild(createRadioCard(radio, categoryKey));
        });
    }

    return section;
}

function createRadioCard(radio, categoryKey) {
    const card = document.createElement("div");
    card.className = "radio-card";
    card.dataset.url = radio.url;
    card.dataset.category = categoryKey;
    card.draggable = true;

    const isSelected = currentRadio && currentRadio.url === radio.url;
    const isPlaying = isSelected && !audioPlayer.paused;
    const favorited = isFavorite(radio);
    const groupCount = getRadioGroupCount(radio.url);

    if (isSelected) {
        card.classList.add("active");
    }

    const favTitle = favorited ? "Desfavoritar rádio" : "Favoritar rádio";
    const groupTitle = groupCount > 0
        ? `Em ${groupCount} ${groupCount === 1 ? "grupo" : "grupos"} (gerenciar)`
        : "Adicionar a grupos";
    const categoryName = radio.displayCategory || radio.category || "Outras";

    card.innerHTML = `
        <div class="radio-icon">📻</div>
        <div class="radio-name">${escapeHTML(radio.name)}</div>
        ${isPlaying ? `
            <div class="radio-live">
                <span class="radio-live-dot"></span>
                AO VIVO
            </div>
        ` : ""}
        <div class="radio-country">${escapeHTML(categoryName)}</div>
        <button
            class="radio-group-btn ${groupCount > 0 ? "in-group" : ""}"
            type="button"
            title="${groupTitle}"
            aria-label="${groupTitle}"
        >
            +
        </button>
        <button
            class="radio-favorite ${favorited ? "favorited" : ""}"
            type="button"
            title="${favTitle}"
            aria-label="${favTitle}"
        >
            ${favorited ? "★" : "☆"}
        </button>
        <button
            class="radio-play"
            type="button"
            title="${isPlaying ? "Parar rádio" : "Tocar rádio"}"
            aria-label="${isPlaying ? "Parar rádio" : "Tocar rádio"}"
        >
            ${isPlaying ? MEDIA_ICONS.stop : MEDIA_ICONS.play}
        </button>
    `;

    renderStationIcon(card.querySelector(".radio-icon"), radio, "📻");

    const playBtn = card.querySelector(".radio-play");
    playBtn.addEventListener("click", event => {
        event.stopPropagation();

        if (currentRadio && currentRadio.url === radio.url && !audioPlayer.paused) {
            stopRadio();
            return;
        }

        playRadio(radio);
    });

    const favoriteBtn = card.querySelector(".radio-favorite");
    favoriteBtn.addEventListener("click", event => {
        event.stopPropagation();
        toggleFavorite(radio);
    });

    const groupBtn = card.querySelector(".radio-group-btn");
    groupBtn.addEventListener("click", event => {
        event.stopPropagation();
        openGroupAssignModal(radio);
    });

    /* --- Drag & Drop (PC / Mouse) --- */
    card.addEventListener("dragstart", event => {
        if (event.target.closest("button")) {
            event.preventDefault();
            return;
        }

        draggedCard = card;
        card.classList.add("dragging");
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", radio.url);
    });

    card.addEventListener("dragover", event => {
        if (!draggedCard || draggedCard === card) return;
        if (draggedCard.dataset.category !== card.dataset.category) return;

        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        card.classList.add("drag-over");
    });

    card.addEventListener("dragleave", () => {
        card.classList.remove("drag-over");
    });

    card.addEventListener("drop", event => {
        if (!draggedCard || draggedCard === card) return;
        if (draggedCard.dataset.category !== card.dataset.category) return;

        event.preventDefault();
        card.classList.remove("drag-over");
        moveCardInGrid(draggedCard, card);
    });

    card.addEventListener("dragend", () => {
        card.classList.remove("dragging");
        radioApp.querySelectorAll(".radio-card.drag-over").forEach(el => {
            el.classList.remove("drag-over");
        });
        draggedCard = null;
    });

    /* --- Drag & Drop (Mobile / Touch via toque longo) --- */
    card.addEventListener("touchstart", event => {
        if (event.target.closest("button") || event.touches.length !== 1) return;

        const touch = event.touches[0];
        touchStartX = touch.clientX;
        touchStartY = touch.clientY;

        touchLongPressTimer = setTimeout(() => {
            touchDragCard = card;
            card.classList.add("dragging");
            if (navigator.vibrate) {
                navigator.vibrate(25);
            }
        }, TOUCH_DRAG_DELAY_MS);
    }, { passive: true });

    card.addEventListener("touchmove", event => {
        if (event.touches.length !== 1) return;

        const touch = event.touches[0];

        if (!touchDragCard) {
            const movedX = Math.abs(touch.clientX - touchStartX);
            const movedY = Math.abs(touch.clientY - touchStartY);
            if (movedX > 10 || movedY > 10) {
                clearTimeout(touchLongPressTimer);
                touchLongPressTimer = null;
            }
            return;
        }

        event.preventDefault();

        const hoveredEl = document.elementFromPoint(touch.clientX, touch.clientY);
        const targetCard = hoveredEl ? hoveredEl.closest(".radio-card") : null;

        if (touchDragTarget && touchDragTarget !== targetCard) {
            touchDragTarget.classList.remove("drag-over");
            touchDragTarget = null;
        }

        if (
            targetCard &&
            targetCard !== touchDragCard &&
            targetCard.dataset.category === touchDragCard.dataset.category
        ) {
            targetCard.classList.add("drag-over");
            touchDragTarget = targetCard;
        }
    }, { passive: false });

    card.addEventListener("touchend", () => {
        if (touchDragCard && touchDragTarget) {
            moveCardInGrid(touchDragCard, touchDragTarget);
        }
        clearTouchDragState();
    });

    card.addEventListener("touchcancel", clearTouchDragState);

    return card;
}

function updateActiveCards() {
    const cards = radioApp.querySelectorAll(".radio-card");

    cards.forEach(card => {
        const cardUrl = card.dataset.url;
        const isSelected = Boolean(currentRadio && currentRadio.url === cardUrl);
        const isPlaying = isSelected && !audioPlayer.paused;

        card.classList.toggle("active", isSelected);

        const playBtn = card.querySelector(".radio-play");
        if (playBtn) {
            playBtn.innerHTML = isPlaying ? MEDIA_ICONS.stop : MEDIA_ICONS.play;
            const btnLabel = isPlaying ? "Parar rádio" : "Tocar rádio";
            playBtn.title = btnLabel;
            playBtn.setAttribute("aria-label", btnLabel);
        }

        const existingBadge = card.querySelector(".radio-live");
        if (isPlaying && !existingBadge) {
            const liveBadge = document.createElement("div");
            liveBadge.className = "radio-live";
            liveBadge.innerHTML = `
                <span class="radio-live-dot"></span>
                AO VIVO
            `;
            const nameEl = card.querySelector(".radio-name");
            if (nameEl) {
                nameEl.insertAdjacentElement("afterend", liveBadge);
            } else {
                card.appendChild(liveBadge);
            }
        } else if (!isPlaying && existingBadge) {
            existingBadge.remove();
        }
    });
}

/* ==========================================
   RECONEXÃO AUTOMÁTICA (4G/5G)
========================================== */

function clearReconnectTimer() {
    if (reconnectTimer !== null) {
        clearTimeout(reconnectTimer);
        reconnectTimer = null;
    }
}

function scheduleReconnect() {
    if (!currentRadio || !shouldBePlaying) return;

    clearReconnectTimer();

    if (reconnectAttempts >= RECONNECT_MAX_ATTEMPTS) {
        setPlayPauseIcon("play");
        setPlayerStatusText("Sinal perdido. Toque em ▶ para reconectar.");
        updateActiveCards();
        return;
    }

    reconnectAttempts += 1;
    setPlayPauseIcon("loading");
    setPlayerStatusText(`Sinal perdido. Reconectando (${reconnectAttempts}/${RECONNECT_MAX_ATTEMPTS})...`);
    updateActiveCards();

    reconnectTimer = setTimeout(() => {
        reconnectTimer = null;
        attemptReconnect();
    }, RECONNECT_DELAY_MS);
}

async function attemptReconnect() {
    if (!currentRadio || !shouldBePlaying) return;

    try {
        setPlayerStatusText(`Reconectando (${reconnectAttempts}/${RECONNECT_MAX_ATTEMPTS})...`);
        setPlayPauseIcon("loading");

        audioPlayer.src = currentRadio.url;
        audioPlayer.load();

        await audioPlayer.play();

        startListeningCounter(currentRadio);
        startTimeTracking(currentRadio);

        setPlayPauseIcon("stop");
        setPlayerStatusHTML(LIVE_BADGE_HTML);
        updateActiveCards();
    } catch (error) {
        console.warn(`Falha na reconexão (${reconnectAttempts}/${RECONNECT_MAX_ATTEMPTS}):`, error);
        if (shouldBePlaying && currentRadio) {
            scheduleReconnect();
        }
    }
}

// Se o sinal do celular voltar enquanto a rádio estava tentando tocar, reconecta na hora
window.addEventListener("online", () => {
    if (currentRadio && shouldBePlaying && audioPlayer.paused) {
        clearReconnectTimer();
        reconnectAttempts = 1;
        attemptReconnect();
    }
});

/* ==========================================
   CONTROLE DE REPRODUÇÃO (PLAY / STOP)
========================================== */

async function playRadio(radio) {
    try {
        if (isRecording || isRecordingConnecting) {
            stopRecording();
        }

        clearReconnectTimer();
        stopListeningCounter();
        stopTimeTracking();

        currentRadio = radio;
        shouldBePlaying = true;
        hasPlayedSuccessfully = false;
        reconnectAttempts = 0;

        currentStation.textContent = radio.name;
        renderStationIcon(playerStationIcon, radio, "🎵");
        setPlayerStatusText("Conectando...");
        setPlayPauseIcon("loading");
        openPlayerModal();
        updateActiveCards();

        audioPlayer.src = radio.url;
        audioPlayer.load();

        await audioPlayer.play();

        hasPlayedSuccessfully = true;
        addToRecent(radio);
        startListeningCounter(radio);
        startTimeTracking(radio);

        setPlayPauseIcon("stop");
        setPlayerStatusHTML(LIVE_BADGE_HTML);

        updateActiveCards();
    } catch (error) {
        console.error("Erro ao reproduzir:", error);

        shouldBePlaying = false;
        setPlayPauseIcon("play");
        setPlayerStatusText("Não foi possível reproduzir esta rádio no navegador.");

        updateActiveCards();
    }
}

function stopRadio(statusMessage = "Escolha uma rádio para começar.") {
    shouldBePlaying = false;
    hasPlayedSuccessfully = false;
    reconnectAttempts = 0;
    clearReconnectTimer();
    clearSleepTimer();
    if (isRecording || isRecordingConnecting) {
        stopRecording();
    }

    audioPlayer.pause();
    stopListeningCounter();
    stopTimeTracking();

    audioPlayer.removeAttribute("src");
    audioPlayer.load();

    currentRadio = null;
    currentStation.textContent = "Nenhuma rádio selecionada";
    renderStationIcon(playerStationIcon, null, "🎵");
    setPlayPauseIcon("play");
    setPlayerStatusText(statusMessage);
    syncModalWithRadio(null);
    closePlayerModal();

    updateActiveCards();
}

function getLastPlayedRadio() {
    if (!recentRadios.length || !radios.length) return null;

    for (const item of recentRadios) {
        const found = radios.find(r => r.url === item.url);
        if (found) return found;
    }

    return null;
}

async function handlePlayPauseToggle() {
    if (!currentRadio) {
        if (!radios.length) {
            setPlayerStatusText("Aguarde o carregamento das rádios...");
            return;
        }

        const lastPlayed = getLastPlayedRadio();
        if (lastPlayed) {
            playRadio(lastPlayed);
            return;
        }

        setPlayerStatusText("Escolha uma rádio primeiro.");
        return;
    }

    if (!audioPlayer.paused || reconnectTimer !== null) {
        stopRadio();
        return;
    }

    try {
        clearReconnectTimer();
        shouldBePlaying = true;
        reconnectAttempts = 0;

        setPlayerStatusText("Conectando...");
        setPlayPauseIcon("loading");

        audioPlayer.src = currentRadio.url;
        audioPlayer.load();

        await audioPlayer.play();

        hasPlayedSuccessfully = true;
        startListeningCounter(currentRadio);
        startTimeTracking(currentRadio);

        setPlayPauseIcon("stop");
        setPlayerStatusHTML(LIVE_BADGE_HTML);

        updateActiveCards();
    } catch (error) {
        console.error("Erro ao iniciar rádio:", error);
        shouldBePlaying = false;
        setPlayPauseIcon("play");
        setPlayerStatusText("Não foi possível iniciar a rádio.");
        updateActiveCards();
    }
}

playPauseButton.addEventListener("click", handlePlayPauseToggle);

if (modalPlayPauseButton) {
    modalPlayPauseButton.addEventListener("click", handlePlayPauseToggle);
}

/* ==========================================
   GRAVAÇÃO DE ÁUDIO (REC — CLOUDFLARE WORKER)
========================================== */

let isRecording = false;
let isRecordingConnecting = false;
let activeRecordingSession = null;
let recordingStartTime = null;
let recordingClockInterval = null;
let recordingFinishBlinkTimer = null;
let recordingErrorTimer = null;

function formatRecordElapsed(totalSeconds) {
    const safeSeconds = Math.max(0, Math.floor(totalSeconds));
    const hours = Math.floor(safeSeconds / 3600);
    const minutes = Math.floor((safeSeconds % 3600) / 60);
    const seconds = safeSeconds % 60;

    if (hours > 0) {
        return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }

    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function getAudioExtensionFromMime(mimeType) {
    const cleanMime = String(mimeType || "").split(";")[0].trim().toLowerCase();

    if (cleanMime.includes("aac")) return "aac";
    if (cleanMime.includes("mp4") || cleanMime.includes("m4a")) return "m4a";
    if (cleanMime.includes("ogg")) return "ogg";
    if (cleanMime.includes("flac")) return "flac";
    if (cleanMime.includes("wav")) return "wav";
    return "mp3";
}

function buildRecordingFilename(radioName, mimeType) {
    const slug = String(radioName || "radio")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "radio";

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    const ext = getAudioExtensionFromMime(mimeType);

    return `${slug}_${hh}-${mm}-${ss}.${ext}`;
}

function triggerRecordingDownload(chunks, mimeType, radioName) {
    if (!Array.isArray(chunks) || !chunks.length) return false;

    const cleanMime = String(mimeType || "audio/mpeg").split(";")[0].trim() || "audio/mpeg";
    const blob = new Blob(chunks, { type: cleanMime });
    if (blob.size === 0) return false;

    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = buildRecordingFilename(radioName, cleanMime);
    link.style.display = "none";

    document.body.appendChild(link);
    link.click();
    link.remove();

    // Pequeno atraso antes de revogar para garantir download íntegro no Chrome/PWA mobile
    setTimeout(() => URL.revokeObjectURL(objectUrl), 15000);
    return true;
}

function clearRecordingVisualTimers() {
    if (recordingClockInterval !== null) {
        clearInterval(recordingClockInterval);
        recordingClockInterval = null;
    }

    if (recordingFinishBlinkTimer !== null) {
        clearTimeout(recordingFinishBlinkTimer);
        recordingFinishBlinkTimer = null;
    }

    if (recordingErrorTimer !== null) {
        clearTimeout(recordingErrorTimer);
        recordingErrorTimer = null;
    }
}

function resetRecordTimerUI() {
    if (!modalRecordTimer) return;
    modalRecordTimer.className = "modal-record-timer";
    modalRecordTimer.innerHTML = "";
}

function updateRecordButtonUI(recording, connecting = false) {
    if (!modalRecordButton) return;

    modalRecordButton.classList.toggle("recording", recording);
    modalRecordButton.classList.toggle("connecting", connecting && !recording);

    let label = "Gravar trecho da rádio";
    if (recording) {
        label = "Parar gravação";
    } else if (connecting) {
        label = "Cancelar gravação";
    }

    modalRecordButton.setAttribute("aria-label", label);
    modalRecordButton.setAttribute("title", label);
}

function updateRecordElapsedUI() {
    if (!modalRecordTimer || !isRecording || recordingStartTime === null) return;

    const elapsedSeconds = (Date.now() - recordingStartTime) / 1000;
    const formatted = formatRecordElapsed(elapsedSeconds);

    modalRecordTimer.className = "modal-record-timer visible";
    modalRecordTimer.innerHTML = `<span class="rec-timer-dot" aria-hidden="true"></span><span>${formatted}</span>`;
}

function showRecordError(message) {
    clearRecordingVisualTimers();
    if (!modalRecordTimer) return;

    modalRecordTimer.className = "modal-record-timer visible error";
    modalRecordTimer.textContent = message;

    recordingErrorTimer = setTimeout(() => {
        recordingErrorTimer = null;
        if (!isRecording && !isRecordingConnecting) {
            resetRecordTimerUI();
        }
    }, 3500);
}

function blinkAndHideRecordTimer(finalTimeText) {
    clearRecordingVisualTimers();
    if (!modalRecordTimer) return;

    modalRecordTimer.className = "modal-record-timer";
    modalRecordTimer.textContent = finalTimeText;

    // Força reflow para reiniciar a animação de 3 piscas em gravações consecutivas
    void modalRecordTimer.offsetWidth;
    modalRecordTimer.className = "modal-record-timer visible blinking";

    recordingFinishBlinkTimer = setTimeout(() => {
        recordingFinishBlinkTimer = null;
        if (!isRecording && !isRecordingConnecting) {
            resetRecordTimerUI();
        }
    }, 1150);
}

async function startRecording() {
    if (!currentRadio) {
        showRecordError("Escolha uma rádio primeiro.");
        return;
    }

    if (isRecording || isRecordingConnecting) return;

    clearRecordingVisualTimers();

    const session = {
        radio: currentRadio,
        controller: new AbortController(),
        chunks: [],
        mimeType: "audio/mpeg",
        started: false,
        userStopped: false,
        startTime: null
    };

    activeRecordingSession = session;
    isRecordingConnecting = true;
    isRecording = false;
    recordingStartTime = null;

    updateRecordButtonUI(false, true);

    if (modalRecordTimer) {
        modalRecordTimer.className = "modal-record-timer visible connecting";
        modalRecordTimer.textContent = "Conectando gravação...";
    }

    let errorMessage = null;

    try {
        const proxyUrl = `${RECORDER_WORKER_URL}/?url=${encodeURIComponent(session.radio.url)}`;
        const response = await fetch(proxyUrl, {
            method: "GET",
            signal: session.controller.signal,
            cache: "no-store"
        });

        if (!response.ok) {
            let serverMsg = `Não foi possível gravar (${response.status}).`;
            try {
                const payload = await response.json();
                if (payload && payload.error) {
                    serverMsg = payload.error;
                }
            } catch (_) {
                // Ignora caso a resposta de erro não seja JSON
            }
            throw new Error(serverMsg);
        }

        if (!response.body) {
            throw new Error("Seu navegador não suporta captura deste stream.");
        }

        const headerMime = response.headers.get("Content-Type");
        if (headerMime) {
            session.mimeType = headerMime.split(";")[0].trim().toLowerCase() || "audio/mpeg";
        }

        if (session.userStopped) {
            return;
        }

        session.started = true;
        session.startTime = Date.now();

        if (activeRecordingSession === session) {
            isRecordingConnecting = false;
            isRecording = true;
            recordingStartTime = session.startTime;
            updateRecordButtonUI(true, false);
            updateRecordElapsedUI();
            recordingClockInterval = setInterval(updateRecordElapsedUI, 250);
        }

        const reader = response.body.getReader();

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            if (value && value.byteLength > 0) {
                session.chunks.push(value);
            }
        }
    } catch (error) {
        const isAbort = error && (error.name === "AbortError" || session.userStopped);
        if (!isAbort) {
            console.error("Erro na gravação:", error);
            errorMessage = (error && error.message)
                ? error.message
                : "Falha ao gravar o stream da rádio.";
        }
    } finally {
        const isCurrentSession = activeRecordingSession === session;

        if (isCurrentSession) {
            activeRecordingSession = null;
            isRecording = false;
            isRecordingConnecting = false;
            recordingStartTime = null;
            clearRecordingVisualTimers();
            updateRecordButtonUI(false, false);
        }

        const elapsedSeconds = session.startTime
            ? Math.floor((Date.now() - session.startTime) / 1000)
            : 0;

        const saved = session.started
            ? triggerRecordingDownload(session.chunks, session.mimeType, session.radio.name)
            : false;

        if (isCurrentSession) {
            if (saved) {
                blinkAndHideRecordTimer(formatRecordElapsed(elapsedSeconds));
            } else if (errorMessage) {
                showRecordError(errorMessage);
            } else if (session.started && !saved) {
                showRecordError("Nenhum áudio capturado ainda.");
            } else {
                resetRecordTimerUI();
            }
        }
    }
}

function stopRecording() {
    if (!activeRecordingSession) return;

    const session = activeRecordingSession;
    session.userStopped = true;
    updateRecordButtonUI(false, false);

    try {
        session.controller.abort();
    } catch (error) {
        console.warn("Erro ao encerrar gravação:", error);
    }
}

function handleRecordButtonClick() {
    if (isRecording || isRecordingConnecting) {
        stopRecording();
        return;
    }

    startRecording();
}

if (modalRecordButton) {
    modalRecordButton.addEventListener("click", handleRecordButtonClick);
}

/* ==========================================
   CONTROLE DE VOLUME E MUDO
========================================== */

function applyVolume(volume, persist = true) {
    const clampedVolume = Math.max(0, Math.min(1, Number(volume)));
    const percent = Math.round(clampedVolume * 100);

    audioPlayer.volume = clampedVolume;
    volumeControl.value = clampedVolume;
    volumeValue.textContent = percent;

    if (modalVolumeControl) {
        modalVolumeControl.value = clampedVolume;
    }
    if (modalVolumeValue) {
        modalVolumeValue.textContent = percent;
    }

    if (persist) {
        saveToStorage(STORAGE_KEYS.VOLUME, clampedVolume);
    }

    const icon = clampedVolume > 0 ? MEDIA_ICONS.volumeOn : MEDIA_ICONS.volumeMuted;
    const label = clampedVolume > 0 ? "Mutar" : "Ativar som";

    if (clampedVolume > 0) {
        previousVolume = clampedVolume;
    }

    muteButton.innerHTML = icon;
    muteButton.setAttribute("aria-label", label);
    muteButton.setAttribute("title", label);

    if (modalMuteButton) {
        modalMuteButton.innerHTML = icon;
        modalMuteButton.setAttribute("aria-label", label);
        modalMuteButton.setAttribute("title", label);
    }
}

function handleMuteToggle() {
    if (audioPlayer.volume > 0) {
        previousVolume = audioPlayer.volume;
        applyVolume(0);
    } else {
        const restoredVolume = previousVolume > 0 ? previousVolume : 0.8;
        applyVolume(restoredVolume);
    }
}

volumeControl.addEventListener("input", () => {
    applyVolume(volumeControl.value);
});

muteButton.addEventListener("click", handleMuteToggle);

if (modalVolumeControl) {
    modalVolumeControl.addEventListener("input", () => {
        applyVolume(modalVolumeControl.value);
    });
}

if (modalMuteButton) {
    modalMuteButton.addEventListener("click", handleMuteToggle);
}

/* ==========================================
   DROPDOWNS, PESQUISA E ORDENAÇÃO
========================================== */

function toggleDropdown(button, dropdown, otherButtons, otherDropdowns) {
    const isOpen = dropdown.classList.contains("open");

    otherButtons.forEach(btn => btn.setAttribute("aria-expanded", "false"));
    otherDropdowns.forEach(dd => dd.classList.remove("open"));

    if (isOpen) {
        dropdown.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
    } else {
        dropdown.classList.add("open");
        button.setAttribute("aria-expanded", "true");
    }
}

function closeAllDropdowns() {
    recentDropdown.classList.remove("open");
    recentButton.setAttribute("aria-expanded", "false");

    popularDropdown.classList.remove("open");
    popularButton.setAttribute("aria-expanded", "false");

    timeDropdown.classList.remove("open");
    timeButton.setAttribute("aria-expanded", "false");
}

recentButton.addEventListener("click", event => {
    event.stopPropagation();
    toggleDropdown(
        recentButton,
        recentDropdown,
        [popularButton, timeButton],
        [popularDropdown, timeDropdown]
    );
});

popularButton.addEventListener("click", event => {
    event.stopPropagation();
    toggleDropdown(
        popularButton,
        popularDropdown,
        [recentButton, timeButton],
        [recentDropdown, timeDropdown]
    );
});

timeButton.addEventListener("click", event => {
    event.stopPropagation();
    toggleDropdown(
        timeButton,
        timeDropdown,
        [recentButton, popularButton],
        [recentDropdown, popularDropdown]
    );
});

document.addEventListener("click", event => {
    if (
        !event.target.closest(".recent-box") &&
        !event.target.closest(".popular-box") &&
        !event.target.closest(".time-box")
    ) {
        closeAllDropdowns();
    }

    if (!event.target.closest(".sleep-timer-box")) {
        closeSleepTimerDropdown();
    }
});

searchInput.addEventListener("input", () => {
    renderRadios(searchInput.value);
});

sortSelect.addEventListener("change", () => {
    currentSort = sortSelect.value;
    renderRadios(searchInput.value);
});

/* ==========================================
   EVENTOS DO ELEMENTO DE ÁUDIO
========================================== */

audioPlayer.addEventListener("playing", () => {
    clearReconnectTimer();
    reconnectAttempts = 0;
    hasPlayedSuccessfully = true;
    setPlayPauseIcon("stop");
    setPlayerStatusHTML(LIVE_BADGE_HTML);
    updateActiveCards();
});

audioPlayer.addEventListener("waiting", () => {
    if (currentRadio && shouldBePlaying) {
        setPlayerStatusText("Bufferizando...");
    }
});

audioPlayer.addEventListener("error", () => {
    if (!currentRadio || !shouldBePlaying) return;

    checkListeningRequirement();
    stopListeningCounter();
    stopTimeTracking();

    if (hasPlayedSuccessfully) {
        scheduleReconnect();
        return;
    }

    setPlayPauseIcon("play");
    setPlayerStatusText("Erro ao acessar o stream. Toque em ▶ para tentar novamente.");
    updateActiveCards();
});

/* ==========================================
   TELAS DE ESTADO (LOADING / ERRO)
========================================== */

function showLoading() {
    radioApp.innerHTML = `
        <div class="loading">
            <div class="loading-icon">📻</div>
            <p>Carregando suas rádios...</p>
        </div>
    `;
}

function showError() {
    radioApp.innerHTML = `
        <div class="empty">
            <div class="empty-icon">⚠️</div>
            <div>Não foi possível carregar a playlist.</div>
            <p>Verifique sua conexão e tente novamente.</p>
        </div>
    `;
}