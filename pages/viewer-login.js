import { useState } from "react";
import { useRouter } from "next/router";
import SeoHead from "../components/SeoHead";

const ViewerLoginPage = () => {
  const router = useRouter();
  const [email, setEmail] = useState("viewer@blogplatform.com");
  const [password, setPassword] = useState("Viewer@123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const apiBase = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:5000/api";

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${apiBase}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      if (data.user?.role !== "viewer") {
        throw new Error("Only viewer accounts can login to the public blog area.");
      }

      document.cookie = `viewer_token=${encodeURIComponent(data.token)}; Path=/; Max-Age=604800; SameSite=Lax`;
      router.push("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SeoHead
        title="Viewer Login | Northstar Blog"
        description="Login with viewer account to access blog content."
      />
      <section className="viewer-login-wrap">
        <form className="viewer-login-card" onSubmit={onSubmit}>
          <p className="eyebrow">Public Access</p>
          <h1>Viewer Login</h1>
          <p className="viewer-help">
            Admin-created viewer accounts can read published blogs. Editor/Author login is for admin panel.
          </p>

          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />

          {error && <div className="error-box">{error}</div>}

          <button type="submit" className="empty-cta" disabled={loading}>
            {loading ? "Signing in..." : "Login as Viewer"}
          </button>
        </form>
      </section>
    </>
  );
};

export default ViewerLoginPage;
