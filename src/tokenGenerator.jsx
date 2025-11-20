/* // tokenGenerator.js
// Genera un token seguro usando crypto.getRandomValues.
// length: número de caracteres hexadecimales deseados.
export function generateToken(length = 32) {
    if (length <= 0) return ''
    const bytesNeeded = Math.ceil(length / 2)
    const bytes = new Uint8Array(bytesNeeded)
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        crypto.getRandomValues(bytes)
    } else {
        // Fallback no tan seguro (si se ejecuta en entornos sin crypto)
        for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256)
    }
    const hex = Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('')
    return hex.slice(0, length)
}
 */
"use client";

import React, { useState } from "react";
import styles from "./token-generator.module.css";

/**
 * @typedef {Object} Token
 * @property {string} id
 * @property {string} name
 * @property {string} value
 * @property {string} type
 * @property {string} createdAt
 * @property {string} expiresIn
 */

export default function TokenGenerator() {
  const [tokens, setTokens] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    type: "jwt",
    expiresIn: "7d",
    includeTimestamp: true,
    includeUserId: true,
  });
  const [copiedId, setCopiedId] = useState(null);

  const generateRandomToken = (type) => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    let token = "";

    if (type === "jwt") {
      // Simular un JWT
      const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
      const payload = btoa(
        JSON.stringify({
          sub: Math.random().toString(36).substring(7),
          name: formData.name,
          iat: Date.now(),
          exp: Date.now() + 7 * 24 * 60 * 60 * 1000,
        })
      );
      const signature = Array.from(
        { length: 43 },
        () => chars[Math.floor(Math.random() * chars.length)]
      ).join("");
      token = `${header}.${payload}.${signature}`;
    } else if (type === "api") {
      token =
        "sk_" +
        Array.from(
          { length: 48 },
          () => chars[Math.floor(Math.random() * chars.length)]
        ).join("");
    } else if (type === "bearer") {
      token = Array.from(
        { length: 64 },
        () => chars[Math.floor(Math.random() * chars.length)]
      ).join("");
    } else {
      token = Array.from(
        { length: 32 },
        () => chars[Math.floor(Math.random() * chars.length)]
      ).join("");
    }

    return token;
  };

  const handleGenerate = () => {
    if (!formData.name.trim()) {
      alert("Por favor ingresa un nombre para el token");
      return;
    }

    const newToken = {
      id: Date.now().toString(),
      name: formData.name,
      value: generateRandomToken(formData.type),
      type: formData.type.toUpperCase(),
      createdAt: new Date().toLocaleString("es-ES"),
      expiresIn: formData.expiresIn,
    };

    setTokens([newToken, ...tokens]);
    setFormData({ ...formData, name: "" });
  };

  const handleCopy = async (tokenId, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(tokenId);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("Error al copiar:", err);
    }
  };

  const handleDelete = (tokenId) => {
    setTokens(tokens.filter((t) => t.id !== tokenId));
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Generador de Tokens</h1>
        <p className={styles.subtitle}>
          Crea y gestiona tokens de autenticación seguros para tus usuarios
        </p>
      </header>

      <div className={styles.mainGrid}>
        {/* Formulario de generación */}
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>
            <svg
              className={styles.icon}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            Crear Nuevo Token
          </h2>

          <div className={styles.formGroup}>
            <label className={styles.label}>Nombre del Token</label>
            <input
              type="text"
              className={styles.input}
              placeholder="Ej: Token de Producción"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              onKeyPress={(e) => e.key === "Enter" && handleGenerate()}
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Tipo de Token</label>
            <select
              className={styles.select}
              value={formData.type}
              onChange={(e) =>
                setFormData({ ...formData, type: e.target.value })
              }
            >
              <option value="jwt">JWT (JSON Web Token)</option>
              <option value="api">API Key</option>
              <option value="bearer">Bearer Token</option>
              <option value="random">Token Aleatorio</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Tiempo de Expiración</label>
            <select
              className={styles.select}
              value={formData.expiresIn}
              onChange={(e) =>
                setFormData({ ...formData, expiresIn: e.target.value })
              }
            >
              <option value="1h">1 hora</option>
              <option value="24h">24 horas</option>
              <option value="7d">7 días</option>
              <option value="30d">30 días</option>
              <option value="never">Sin expiración</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.checkbox}>
              <input
                type="checkbox"
                className={styles.checkboxInput}
                checked={formData.includeTimestamp}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    includeTimestamp: e.target.checked,
                  })
                }
              />
              <span className={styles.checkboxLabel}>
                Incluir marca de tiempo
              </span>
            </label>

            <label className={styles.checkbox}>
              <input
                type="checkbox"
                className={styles.checkboxInput}
                checked={formData.includeUserId}
                onChange={(e) =>
                  setFormData({ ...formData, includeUserId: e.target.checked })
                }
              />
              <span className={styles.checkboxLabel}>
                Incluir ID de usuario
              </span>
            </label>
          </div>

          <button
            className={styles.generateButton}
            onClick={handleGenerate}
            disabled={!formData.name.trim()}
          >
            Generar Token
          </button>
        </div>

        {/* Lista de tokens */}
        <div className={`${styles.card} ${styles.tokenDisplay}`}>
          <h2 className={styles.cardTitle}>
            <svg
              className={styles.icon}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            Tokens Generados ({tokens.length})
          </h2>

          {tokens.length === 0 ? (
            <div className={styles.emptyState}>
              <svg
                className={styles.emptyIcon}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              <p>No hay tokens generados aún</p>
              <p style={{ fontSize: "0.875rem", marginTop: "0.5rem" }}>
                Crea tu primer token usando el formulario
              </p>
            </div>
          ) : (
            <div className={styles.tokenList}>
              {tokens.map((token) => (
                <div key={token.id} className={styles.tokenItem}>
                  <div className={styles.tokenHeader}>
                    <div>
                      <div className={styles.tokenName}>{token.name}</div>
                      <div className={styles.tokenMeta}>
                        <span className={styles.badge}>{token.type}</span>
                        <span>Creado: {token.createdAt}</span>
                        <span>Expira: {token.expiresIn}</span>
                      </div>
                    </div>
                    <button
                      className={styles.deleteButton}
                      onClick={() => handleDelete(token.id)}
                    >
                      Eliminar
                    </button>
                  </div>

                  <div
                    className={styles.tokenValue}
                    onClick={() => handleCopy(token.id, token.value)}
                  >
                    {token.value}
                    <button className={styles.copyButton}>
                      {copiedId === token.id ? "✓ Copiado" : "Copiar"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
