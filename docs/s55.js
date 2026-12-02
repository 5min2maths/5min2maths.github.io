

















function evacomOk() { return !!(typeof state !== "undefined" && state && state.profile && state.profile.system === "CH" && +state.profile.grade === 11); }


const evacomCur = () => !!(state.evacom && state.evacom.items && (typeof EVACOM === "undefined" || state.evacom.v === EVACOM.V));


const EVACOM_OUVERT = false;
function evacomCard() {

if (!evacomOk()) return "";
if (!EVACOM_OUVERT && location.protocol === "https:" && !(typeof isAuthor === "function" && isAuthor())) return "";

const mois = +String(day()).slice(5, 7);
if (!(mois >= 4 && mois <= 7) && location.protocol === "https:" && !(typeof isAuthor === "function" && isAuthor())) return "";
const E = state.evacom, cur = evacomCur(), last = E && E.runs && E.runs.length ? E.runs[E.runs.length - 1] : null, open = cur && !E.done;
return `<div class="card flat stack evc-card"><div class="eyebrow">🎓 Évaluation bilan de 11e · fin d'année</div><h3>Sujet blanc d'évaluation bilan</h3>
    <p class="small muted">95 minutes : partie 1 sans calculatrice, partie 2 avec ; dans chaque partie, des questions de plus en plus difficiles (★ à ★★★). Un nouveau sujet à chaque fois, un corrigé détaillé, puis ce qu'il te reste à retravailler.</p>
    <button class="btn-sec" id="evacom">📝 ${open ? "Reprendre mon sujet blanc" : "Faire un sujet blanc"}</button>
    ${last ? `<p class="small muted">Dernier sujet blanc : ${last.juste} question${last.juste > 1 ? "s" : ""} juste${last.juste > 1 ? "s" : ""} sur ${last.n}${cur && E.done ? ` · <button type="button" class="btn-ghost small" id="evcbilan">voir le bilan</button>` : ""}</p>` : ""}</div>`;
}
function evacomGo(f) { if (typeof screenEvacom === "function") return f(); withX(f); }

