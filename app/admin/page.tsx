"use client";

import { useEffect, useState } from "react";

export default function AdminPage() {
  const [resume, setResume] = useState<any>(null);
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);

  /* ---------- FETCH ---------- */
  useEffect(() => {
    fetch("/api/resume")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          setResume(data.data);
        }
      });
  }, []);

  /* ---------- LOGIN ---------- */
  const handleLogin = async () => {
    const res = await fetch("/api/admin-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    const data = await res.json();
    if (data.success) setAuthenticated(true);
    else alert("Wrong password");
  };

  /* ---------- SAVE ---------- */
  const handleSave = async () => {
    await fetch("/api/resume", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(resume),
    });

    alert("Saved Successfully 🚀");
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <div className="space-y-4">
          <input
            type="password"
            placeholder="Admin Password"
            className="p-3 bg-gray-900 border border-gray-700 rounded w-64"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            onClick={handleLogin}
            className="bg-white text-black px-6 py-2 rounded w-full"
          >
            Login
          </button>
        </div>
      </div>
    );
  }

  if (!resume) return <div className="text-white p-10">Loading...</div>;

  const updateArray = (field: string, index: number, key: string, value: any) => {
    const updated = [...resume[field]];
    updated[index][key] = value;
    setResume({ ...resume, [field]: updated });
  };

  const addItem = (field: string, template: any) => {
    setResume({
      ...resume,
      [field]: [...(resume[field] || []), template],
    });
  };

  return (
    <div className="min-h-screen bg-black text-white p-10 space-y-14">
      <h1 className="text-3xl font-bold">Admin Panel</h1>

      {/* BASICS */}
      <section>
        <h2 className="text-xl mb-4">Basics</h2>
        {["name", "email", "phone", "summary", "url"].map((field) => (
          <input
            key={field}
            placeholder={field}
            className="w-full p-2 bg-gray-900 border border-gray-700 rounded mb-3"
            value={resume.basics?.[field] || ""}
            onChange={(e) =>
              setResume({
                ...resume,
                basics: { ...resume.basics, [field]: e.target.value },
              })
            }
          />
        ))}
      </section>

      {/* EDUCATION */}
      <section>
        <h2 className="text-xl mb-4">Education</h2>
        {resume.education?.map((edu: any, i: number) => (
          <div key={i} className="mb-6 space-y-2">
            {["degree", "institution", "score", "duration"].map((field) => (
              <input
                key={field}
                placeholder={field}
                className="w-full p-2 bg-gray-900 border border-gray-700 rounded"
                value={edu[field] || ""}
                onChange={(e) =>
                  updateArray("education", i, field, e.target.value)
                }
              />
            ))}
          </div>
        ))}
        <button
          onClick={() =>
            addItem("education", {
              degree: "",
              institution: "",
              score: "",
              duration: "",
            })
          }
          className="bg-gray-700 px-4 py-2 rounded"
        >
          + Add Education
        </button>
      </section>

      {/* INTERNSHIPS */}
      <section>
        <h2 className="text-xl mb-4">Internships</h2>
        {resume.internships?.map((intern: any, i: number) => (
          <div key={i} className="mb-6 space-y-2">
            {["role", "company", "duration"].map((field) => (
              <input
                key={field}
                placeholder={field}
                className="w-full p-2 bg-gray-900 border border-gray-700 rounded"
                value={intern[field] || ""}
                onChange={(e) =>
                  updateArray("internships", i, field, e.target.value)
                }
              />
            ))}
          </div>
        ))}
        <button
          onClick={() =>
            addItem("internships", {
              role: "",
              company: "",
              duration: "",
              description: [],
            })
          }
          className="bg-gray-700 px-4 py-2 rounded"
        >
          + Add Internship
        </button>
      </section>

      {/* PROJECTS */}
      <section>
        <h2 className="text-xl mb-4">Projects</h2>
        {resume.projects?.map((proj: any, i: number) => (
          <div key={i} className="mb-6 space-y-2">
            <input
              placeholder="title"
              className="w-full p-2 bg-gray-900 border border-gray-700 rounded"
              value={proj.title || ""}
              onChange={(e) =>
                updateArray("projects", i, "title", e.target.value)
              }
            />
            <textarea
              placeholder="description"
              className="w-full p-2 bg-gray-900 border border-gray-700 rounded"
              value={proj.description || ""}
              onChange={(e) =>
                updateArray("projects", i, "description", e.target.value)
              }
            />
          </div>
        ))}
        <button
          onClick={() =>
            addItem("projects", {
              title: "",
              description: "",
              tech: [],
            })
          }
          className="bg-gray-700 px-4 py-2 rounded"
        >
          + Add Project
        </button>
      </section>

      {/* SKILLS */}
      <section>
        <h2 className="text-xl mb-4">Skills</h2>

        {["languages", "frameworks", "tools"].map((cat) => (
          <div key={cat} className="mb-6">
            <h3 className="mb-2 capitalize">{cat}</h3>
            {(resume.skills?.[cat] || []).map((skill: string, i: number) => (
              <input
                key={i}
                className="w-full p-2 bg-gray-900 border border-gray-700 rounded mb-2"
                value={skill}
                onChange={(e) => {
                  const updated = [...resume.skills[cat]];
                  updated[i] = e.target.value;
                  setResume({
                    ...resume,
                    skills: { ...resume.skills, [cat]: updated },
                  });
                }}
              />
            ))}
            <button
              onClick={() =>
                setResume({
                  ...resume,
                  skills: {
                    ...resume.skills,
                    [cat]: [...(resume.skills?.[cat] || []), ""],
                  },
                })
              }
              className="bg-gray-700 px-4 py-2 rounded"
            >
              + Add {cat}
            </button>
          </div>
        ))}
      </section>

      {/* POR */}
      <section>
        <h2 className="text-xl mb-4">Positions of Responsibility</h2>
        {resume.positions_of_responsibility?.map((por: any, i: number) => (
          <div key={i} className="mb-6 space-y-2">
            {["role", "organization"].map((field) => (
              <input
                key={field}
                placeholder={field}
                className="w-full p-2 bg-gray-900 border border-gray-700 rounded"
                value={por[field] || ""}
                onChange={(e) =>
                  updateArray(
                    "positions_of_responsibility",
                    i,
                    field,
                    e.target.value
                  )
                }
              />
            ))}
          </div>
        ))}
        <button
          onClick={() =>
            addItem("positions_of_responsibility", {
              role: "",
              organization: "",
              description: [],
            })
          }
          className="bg-gray-700 px-4 py-2 rounded"
        >
          + Add POR
        </button>
      </section>

      <button
        onClick={handleSave}
        className="bg-white text-black px-8 py-3 rounded text-lg"
      >
        Save All Changes
      </button>
    </div>
  );
}