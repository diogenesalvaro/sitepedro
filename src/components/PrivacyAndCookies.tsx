import { useState, useEffect } from "react";
import { Cookie, ShieldCheck, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const CONSENT_STORAGE_KEY = "vade_cookie_consent";
const REOPEN_BANNER_EVENT = "vade:open-cookie-banner";

function getSavedConsent(): string | null {
  try {
    const cookieMatch = document.cookie
      .split("; ")
      .find((row) => row.startsWith(`${CONSENT_STORAGE_KEY}=`));
    if (cookieMatch) {
      return cookieMatch.split("=")[1] ?? null;
    }
  } catch {
    // Ignora se document.cookie estiver restrito
  }

  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveConsent(choice: "accepted" | "essential"): void {
  try {
    const secureFlag = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${CONSENT_STORAGE_KEY}=${choice}; path=/; max-age=31536000; SameSite=Lax${secureFlag}`;
  } catch {
    // Ignora erro caso cookies estejam bloqueados
  }

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // Ignora erro caso localStorage esteja bloqueado pelo navegador
  }
}

interface CookieBannerProps {
  onOpenPrivacy: () => void;
}

export const CookieBanner = ({ onOpenPrivacy }: CookieBannerProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!getSavedConsent()) {
      setIsVisible(true);
    }

    const handleReopen = () => setIsVisible(true);
    window.addEventListener(REOPEN_BANNER_EVENT, handleReopen);
    return () => window.removeEventListener(REOPEN_BANNER_EVENT, handleReopen);
  }, []);

  const handleConsent = (choice: "accepted" | "essential") => {
    saveConsent(choice);
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3 }}
          aria-label="Aviso de cookies e privacidade"
          className="fixed bottom-24 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-auto z-50 max-w-md bg-[#161616]/[0.97] backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5 shadow-[0_12px_40px_rgba(0,0,0,0.85)] text-white"
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-brand-yellow/15 border border-brand-yellow/30 flex items-center justify-center text-brand-yellow shrink-0 mt-0.5">
              <Cookie size={18} />
            </div>

            <div className="text-xs sm:text-sm leading-relaxed text-zinc-300">
              <p className="font-bold text-white mb-1">Sua privacidade importa</p>
              <p className="text-xs text-zinc-400">
                Utilizamos recursos essenciais para garantir o funcionamento seguro do site. Saiba mais em nossa{" "}
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="text-brand-yellow hover:underline font-semibold cursor-pointer"
                >
                  Política de Privacidade e Cookies
                </button>
                .
              </p>

              <div className="flex flex-wrap items-center gap-2 mt-3.5">
                <button
                  type="button"
                  onClick={() => handleConsent("accepted")}
                  className="bg-brand-yellow hover:bg-yellow-400 text-brand-black font-bold text-xs px-4 py-2 rounded-lg transition-colors cursor-pointer"
                >
                  Aceitar
                </button>
                <button
                  type="button"
                  onClick={() => handleConsent("essential")}
                  className="bg-white/5 hover:bg-white/10 border border-white/15 text-zinc-200 font-semibold text-xs px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
                >
                  Apenas essenciais
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal = ({ isOpen, onClose }: PrivacyPolicyModalProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[85vh] bg-[#161616] border border-brand-yellow/30 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.85)] text-white flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/10 bg-[#1c1c1c]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-brand-yellow/15 border border-brand-yellow/30 flex items-center justify-center text-brand-yellow">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h3 id="privacy-modal-title" className="text-lg sm:text-xl font-black uppercase tracking-tight">
                    Política de Privacidade e Cookies
                  </h3>
                  <p className="text-xs text-zinc-400">Transparência e conformidade com a LGPD (Lei nº 13.709/2018)</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar política de privacidade"
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-5 text-sm text-zinc-300 leading-relaxed">
              <section>
                <h4 className="text-brand-yellow font-bold uppercase text-xs tracking-wider mb-1.5">
                  1. Sobre este site
                </h4>
                <p>
                  O site do <strong>Vade Concursos</strong> tem como finalidade apresentar nossos materiais preparatórios digitais. Não coletamos nem armazenamos dados bancários, senhas ou documentos pessoais diretamente nesta página.
                </p>
              </section>

              <section>
                <h4 className="text-brand-yellow font-bold uppercase text-xs tracking-wider mb-1.5">
                  2. Uso de Cookies e Armazenamento Local
                </h4>
                <p>
                  Utilizamos armazenamento local (<em>localStorage</em>) e cookies estritamente necessários para lembrar a sua escolha de consentimento e assegurar a navegação adequada. Caso venham a ser utilizados cookies de medição ou publicidade no futuro, eles serão empregados exclusivamente para melhorar sua experiência e mensurar o desempenho de campanhas.
                </p>
              </section>

              <section>
                <h4 className="text-brand-yellow font-bold uppercase text-xs tracking-wider mb-1.5">
                  3. Pagamentos Seguros via Kiwify
                </h4>
                <p>
                  Ao clicar em <strong>"Quero Minha Vaga"</strong>, você é direcionado ao ambiente oficial de checkout da plataforma <strong>Kiwify</strong>, que opera com criptografia SSL e padrões de segurança PCI-DSS para processar seu pagamento (Pix ou Cartão) e liberar o acesso ao material.
                </p>
              </section>

              <section>
                <h4 className="text-brand-yellow font-bold uppercase text-xs tracking-wider mb-1.5">
                  4. Atendimento via WhatsApp
                </h4>
                <p>
                  O contato pelo botão de WhatsApp é iniciado voluntariamente por você, sendo utilizado exclusivamente para tirar dúvidas sobre os materiais, atendimento ao aluno ou solicitações de suporte e garantia.
                </p>
              </section>

              <section>
                <h4 className="text-brand-yellow font-bold uppercase text-xs tracking-wider mb-1.5">
                  5. Seus Direitos (LGPD) e Contato
                </h4>
                <p>
                  Em conformidade com a Lei Geral de Proteção de Dados (LGPD), você pode solicitar informações, esclarecimentos ou exclusão de eventuais dados tratados em atendimento através do e-mail{" "}
                  <span className="text-white font-semibold">contato@vadeconcursos.com.br</span>.
                </p>
              </section>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-white/10 bg-[#1c1c1c] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  window.dispatchEvent(new Event(REOPEN_BANNER_EVENT));
                }}
                className="text-xs sm:text-sm text-zinc-400 hover:text-brand-yellow underline underline-offset-4 transition-colors cursor-pointer"
              >
                Gerenciar preferências de cookies
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn-primary py-2.5 px-6 text-xs sm:text-sm cursor-pointer"
              >
                Entendi
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
