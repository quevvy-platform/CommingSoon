import { useState } from "react";
import { PageLoader, Navbar, Footer, Toast } from "../components/shared";
import "../styles/globals.css";

export default function Donate() {
  const [form, setForm] = useState({
    name: "", email: "", amount: "", txId: "", message: "", method: ""
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" | "info" } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.amount || !form.txId || !form.method) {
      setToast({ msg: "Veuillez remplir tous les champs obligatoires.", type: "error" });
      return;
    }
    if (parseFloat(form.amount) < 1) {
      setToast({ msg: "Le montant minimum est de 1 USD.", type: "error" });
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const body = encodeURIComponent(
        `CONFIRMATION DE DON QUEVVYTICKETS\n\nNom: ${form.name}\nEmail: ${form.email || "Non fourni"}\nMontant: $${form.amount}\nMéthode: ${form.method}\nID Transaction: ${form.txId}\nMessage: ${form.message || "Aucun"}\n\n---\nMerci pour votre soutien !`
      );
      window.location.href = `mailto:info@quevvy.com?subject=${encodeURIComponent(`[Don QuevvyTickets] ${form.name} — $${form.amount}`)}&body=${body}`;
      setToast({ msg: "Merci ! Votre confirmation de don va être envoyée par email. Vérification sous 24h.", type: "success" });
      setForm({ name: "", email: "", amount: "", txId: "", message: "", method: "" });
    }, 600);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "0.95rem 1.2rem",
    background: "rgba(16,20,32,0.9)", border: "1.5px solid rgba(110,231,179,0.22)",
    borderRadius: "1.1rem", color: "#F0F3FA", fontSize: "0.95rem",
    fontFamily: "var(--font-body)", outline: "none", transition: "all 0.25s",
  };

  return (
    <>
      <PageLoader />
      {toast && <Toast message={toast.msg} type={toast.type} onClose={() => setToast(null)} />}

      <div className="container">
        <Navbar backLink={{ href: "/", label: "Accueil", icon: "fas fa-arrow-left" }} />

        {/* Message */}
        <section style={{ textAlign: "center", margin: "2rem 0 3rem", animation: "fadeUp 0.6s ease-out both" }}>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, marginBottom: "1rem" }}>
            Soutenir <span className="gradient-text">QuevvyTickets</span>
          </h1>
          <p style={{ color: "#C9D6FF", maxWidth: 520, margin: "0 auto", fontSize: "1rem", lineHeight: 1.7 }}>
            Contactez-nous pour faire un don. Utilisez nos contacts ci-dessous ou envoyez-nous un message.
          </p>
        </section>

        {/* Contacts */}
        <div style={{
          display: "flex", justifyContent: "center", gap: "1.5rem", flexWrap: "wrap",
          marginBottom: "3rem", animation: "fadeUp 0.7s ease-out 0.1s both",
        }}>
          {[
            { icon: "fas fa-envelope", label: "Email", value: "info@quevvy.com", href: "mailto:info@quevvy.com" },
            { icon: "fab fa-whatsapp", label: "WhatsApp DRC", value: "+243 978 089 552", href: "https://wa.me/243978089552" },
            { icon: "fab fa-whatsapp", label: "WhatsApp RWA", value: "+250 792 871 952", href: "https://wa.me/250792871952" },
          ].map(c => (
            <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" style={{
              display: "flex", alignItems: "center", gap: 10,
              background: "rgba(13,16,24,0.7)", backdropFilter: "blur(14px)",
              border: "1px solid rgba(110,231,179,0.18)", borderRadius: "1.5rem",
              padding: "1rem 1.5rem", textDecoration: "none", transition: "all 0.3s",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(110,231,179,0.5)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(110,231,179,0.18)"; e.currentTarget.style.transform = "translateY(0)"; }}>
              <div style={{
                width: 40, height: 40, borderRadius: "0.8rem",
                background: "rgba(110,231,179,0.1)", border: "1px solid rgba(110,231,179,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center", color: "#6EE7B3",
              }}>
                <i className={c.icon} />
              </div>
              <div>
                <p style={{ fontSize: "0.75rem", color: "#8896B3", marginBottom: 1 }}>{c.label}</p>
                <p style={{ color: "#F0F3FA", fontSize: "0.92rem" }}>{c.value}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Confirmation form */}
        <div style={{
          maxWidth: 560, margin: "0 auto 4rem",
          background: "rgba(13,16,24,0.75)", backdropFilter: "blur(14px)",
          border: "1px solid rgba(110,231,179,0.18)", borderRadius: "2rem", padding: "2rem",
          animation: "fadeUp 0.8s ease-out 0.2s both",
        }}>
          <h2 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.6rem", display: "flex", alignItems: "center", gap: 8 }}>
            <i className="fas fa-check-circle" style={{ color: "#6EE7B3" }} /> Confirmer mon don
          </h2>
          <p style={{ color: "#8896B3", fontSize: "0.88rem", marginBottom: "1.5rem" }}>
            Après votre virement, remplissez ce formulaire pour nous informer.
          </p>

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.83rem", fontWeight: 600, color: "#C9D6FF" }}>
                  Nom complet *
                </label>
                <input style={inputStyle} type="text" placeholder="Votre nom" value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  onFocus={e => (e.target.style.borderColor = "#6EE7B3")}
                  onBlur={e => (e.target.style.borderColor = "rgba(110,231,179,0.22)")} />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.83rem", fontWeight: 600, color: "#C9D6FF" }}>
                  Email (optionnel)
                </label>
                <input style={inputStyle} type="email" placeholder="vous@email.com" value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  onFocus={e => (e.target.style.borderColor = "#6EE7B3")}
                  onBlur={e => (e.target.style.borderColor = "rgba(110,231,179,0.22)")} />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.83rem", fontWeight: 600, color: "#C9D6FF" }}>
                  Montant (USD) *
                </label>
                <input style={inputStyle} type="number" placeholder="ex: 25" min="1" value={form.amount}
                  onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
                  onFocus={e => (e.target.style.borderColor = "#6EE7B3")}
                  onBlur={e => (e.target.style.borderColor = "rgba(110,231,179,0.22)")} />
              </div>
              <div>
                <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.83rem", fontWeight: 600, color: "#C9D6FF" }}>
                  Méthode *
                </label>
                <select style={{ ...inputStyle, appearance: "none", cursor: "pointer" }} value={form.method}
                  onChange={e => setForm(f => ({ ...f, method: e.target.value }))}>
                  <option value="">Sélectionner</option>
                  <option value="Virement Bancaire">Virement Bancaire</option>
                  <option value="M-Pesa">M-Pesa</option>
                  <option value="MTN Mobile Money">MTN Mobile Money</option>
                  <option value="PayPal">PayPal</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.83rem", fontWeight: 600, color: "#C9D6FF" }}>
                ID Transaction *
              </label>
              <input style={inputStyle} type="text" placeholder="Numéro/référence de transaction" value={form.txId}
                onChange={e => setForm(f => ({ ...f, txId: e.target.value }))}
                onFocus={e => (e.target.style.borderColor = "#6EE7B3")}
                onBlur={e => (e.target.style.borderColor = "rgba(110,231,179,0.22)")} />
            </div>

            <div>
              <label style={{ display: "block", marginBottom: "0.4rem", fontSize: "0.83rem", fontWeight: 600, color: "#C9D6FF" }}>
                Message
              </label>
              <textarea style={{ ...inputStyle, minHeight: 100, resize: "vertical" }}
                placeholder="Un mot pour la communauté QuevvyTickets..."
                value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                onFocus={e => (e.target.style.borderColor = "#6EE7B3")}
                onBlur={e => (e.target.style.borderColor = "rgba(110,231,179,0.22)")} />
            </div>

            <button type="submit" className="btn-primary" disabled={loading}
              style={{ width: "100%", justifyContent: "center", padding: "1.1rem", fontSize: "1rem" }}>
              {loading
                ? <><i className="fas fa-spinner fa-spin" /> Envoi en cours...</>
                : <><i className="fas fa-heart" /> Envoyer ma confirmation</>}
            </button>
            <p style={{ color: "#4B5563", fontSize: "0.78rem", textAlign: "center" }}>
              <i className="fas fa-info-circle" style={{ marginRight: 4 }} />
              Votre client email s'ouvrira — envoyez le message. Vérification sous 24h.
            </p>
          </form>
        </div>

        <Footer />
      </div>
    </>
  );
}
