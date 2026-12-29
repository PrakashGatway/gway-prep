"use client";

import { useState } from "react";
import styles from "./sat-inline-book.module.css";

export default function SatInlineBook({ syllabus }: { syllabus: boolean }) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const open = hovered || pinned;
  const title = syllabus ? "SYLLABUS DOWNLOAD" : "PRACTICE MATERIAL";
  return (
    <div className={styles.slot}
      onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}>
      <button type="button" className={styles.trigger}
        aria-label={`Preview SAT ${title.toLowerCase()}`} aria-expanded={open}
        onClick={() => setPinned(value => !value)}
        onBlur={() => setPinned(false)}
        onKeyDown={event => { if (event.key === "Escape") { setHovered(false); setPinned(false); } }}>
        <span className={`${styles.scene} ${open ? styles.open : ""}`} aria-hidden="true">
          <span className={styles.book}>
            <span className={styles.back} />
            <span className={styles.spine}><b>SAT</b> {title}</span>
            <span className={styles.edge} />
            <span className={styles.page}>
              <strong>Math</strong><small>44 questions · 70 minutes</small>
              <b>Algebra</b>Linear equations and inequalities
              <b>Advanced Math</b>Functions and nonlinear equations
              <b>Data Analysis</b>Ratios, percentages and statistics
              <b>Geometry</b>Area, volume and triangles
            </span>
            <span className={styles.cover}>
              <span className={styles.front}>
                <b><em>SAT</em><br />{syllabus ? <>SYLLABUS<br />DOWNLOAD</> : <>PRACTICE<br />MATERIAL</>}</b>
                <i />
                <small>{syllabus ? "The Reading and Writing and Math topics in one file." : "Practice questions to try before you join a batch."}</small>
              </span>
              <span className={styles.inside}>
                <strong>Reading and Writing</strong><small>54 questions · 64 minutes</small>
                <b>Craft and Structure</b>Words in context and text purpose
                <b>Information and Ideas</b>Central ideas and evidence
                <b>English Conventions</b>Sentence structure and punctuation
              </span>
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}
