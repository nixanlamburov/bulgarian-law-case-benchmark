<p align="center">
  <a href="https://nixanlamburov.github.io/bulgarian-law-case-benchmark/">
    <img src="assets/brand/github-hero.png" alt="NIXAN AI — Bulgarian Law Case Benchmark. 19 completed runs. One common 100-point legal review." width="100%">
  </a>
</p>

<p align="center">
  <strong><a href="https://nixanlamburov.github.io/bulgarian-law-case-benchmark/">Explore the interactive benchmark</a></strong>
  &nbsp; · &nbsp; <a href="#results">Results</a>
  &nbsp; · &nbsp; <a href="#methodology">Methodology</a>
  &nbsp; · &nbsp; <a href="#downloads">Downloads</a>
  &nbsp; · &nbsp; <a href="https://www.nixan.ai/">NIXAN AI</a>
</p>

<p align="center">
  <strong>19 evaluated runs &nbsp; / &nbsp; 9 cloud · 7 local · 3 hybrid &nbsp; / &nbsp; 100 points</strong><br>
  Results: 16 December 2026 &nbsp; · &nbsp; Published: 17 December 2026
</p>

---

## Results

A source-grounded review of saved answers to one Bulgarian law case. Every listed answer is assessed under the same five-dimension legal rubric.

| **01 · Astra 6.3 Max** | **02 · Claude Opus 5.5 Max** | **03 · Gemini 4 Neon xhigh** |
|:---:|:---:|:---:|
| **99 / 100** | **94 / 100** | **93 / 100** |
| Cloud · OpenRouter / Codex | Cloud · Anthropic API / OpenCode | Cloud · OpenRouter / OpenCode |

**Current local run:** DeepSeek V4.1 Flash 1214 Uncensored on 4 Spark — **77 / 100**, rank **6**.

<details>
<summary><strong>Open the complete ranking — all 19 evaluated runs</strong></summary>

| Rank | Run | Model | Configuration | Category | Score / 100 |
|---:|:---:|---|---|:---:|---:|
| 1 | S26 | Astra 6.3 Max | OpenRouter / Codex | Cloud | **99** |
| 2 | S33 | Claude Opus 5.5 Max | Anthropic API / OpenCode | Cloud | **94** |
| 3 | S24 | Gemini 4 Neon xhigh | OpenRouter / OpenCode | Cloud | **93** |
| 4 | S03 | DeepSeek V4.1 Weightless | 3 Spark | Local | **82** |
| 5 | S01 | DeepSeek V4.1 Official | 4 Spark | Local | **80** |
| 6 | S07 | DeepSeek V4.1 Flash 1214 Uncensored | 4 Spark / current local run | Local | **77** |
| 7 | S25 | Qwen4 35B A3B xhigh | OpenRouter / OpenCode | Cloud | **76** |
| 8 | S29 | DeepSeek V4.1 Flash Max | OpenRouter / OpenCode, recovered | Cloud | **75** |
| 9 | S05 | GLM 5.3 Full (original) | 4 Spark | Local | **74** |
| 10 | S02 | DeepSeek V4.1 Weightless | 4 Spark | Local | **71** |
| 11 | S27 | DeepSeek V4.1 Flash 1017 | OpenRouter / OpenCode | Cloud | **70** |
| 11 | S28 | GLM 5.3 FlashX Legal | OpenRouter / OpenCode | Cloud | **70** |
| 13 | S04 | GLM 5.3 Full C2aKP | 4 Spark | Local | **69** |
| 14 | S30 | Qwen 27B + GLM 5.3 | Local hybrid, 31 Oct 2026 | Hybrid | **61** |
| 15 | S32 | Qwen 27B + GLM 5.3 | Local hybrid, 1 Nov 2026 | Hybrid | **55** |
| 16 | S31 | Qwen 27B + GLM 5.3 | Local hybrid, 1 Nov 2026 | Hybrid | **52** |
| 17 | S06 | Nemotron 3 Ultra NVFP4 | 4 Spark | Local | **38** |
| 18 | S08 | Nemotron 3 Ultra | NVIDIA Cloud, first run | Cloud | **34** |
| 18 | S21 | Nemotron 3 Ultra | NVIDIA Cloud, 13-model series | Cloud | **34** |



Equal scores share a rank: the two 70-point answers rank 11, and the two 34-point answers rank 18. Repeated model names identify distinct configurations or runs; the run ID distinguishes each saved answer.

</details>

### The complete comparison

<p align="center">
  <a href="assets/bulgarian-law-case-benchmark-2026-12-16.png">
    <img src="assets/bulgarian-law-case-benchmark-2026-12-16.png" alt="Full NIXAN comparison of all 19 evaluated runs, ranked by common legal-review score." width="960">
  </a>
</p>

## Methodology

The case requires a source-grounded civil-law response covering procedural deadlines, maintenance charges, pool expenses and unjust enrichment, standing and representation, and evidentiary strategy. **27 subcriteria** contribute to the common **100-point** score.

| Review dimension | Maximum |
|---|---:|
| Procedure and deadlines | **20** |
| Maintenance charges | **25** |
| Pool expenses and unjust enrichment | **25** |
| Standing, representation and evidence | **20** |
| Uncertainty handling and professional discipline | **10** |
| **Total** | **100** |

### How to read the results

- Scores are AI-assisted assessments of **saved answers to one legal case**. They express review points, rather than a calibrated accuracy percentage or pass rate.
- Tools, runtime configurations, OCR/vision access and budgets differed. The comparison describes the recorded answers and systems under those conditions.
- Earlier automated point totals and historical assessments are separate measurements; they are not converted into these common scores.
- The archive contains **33 records**. The **14 without a verified final answer remain unscored**, rather than receiving zero.
- Elapsed times in the CSV refer to the corresponding runs and reflect their configuration differences. The review has not received independent human legal validation.

<details>
<summary><strong>Review note — Claude Opus 5.5 Max</strong></summary>

The direct Anthropic API run was added at **94/100**, with dimension scores **19 / 25 / 20 / 20 / 10**. Two independent AI reviews of this answer returned 95 and 93; criterion-level adjudication produced the final 94. This describes the Opus addition and does not imply that every run received the same two-reviewer process. The previous 18 common scores were preserved.

</details>

## Downloads

| File | Format | Use |
|---|:---:|---|
| [High-resolution infographic](assets/bulgarian-law-case-benchmark-2026-12-16.png) | PNG · 3600 × 5000 | Sharing and full-detail viewing |
| [Print-ready infographic](assets/bulgarian-law-case-benchmark-2026-12-16.pdf) | PDF | Printing and document distribution |
| [Vector artwork source](assets/bulgarian-law-case-benchmark-2026-12-16.svg) | SVG | Scalable artwork and design work |
| [Aggregate results](results/scores-2026-12-16.csv) | CSV | Scores, dimensions and run times |
| [Original NIXAN AI logo](assets/brand/nixan-logo.webp) | WEBP | Owner-supplied brand artwork |

## NIXAN AI

**Applied Intelligence.** The visual identity follows [nixan.ai](https://www.nixan.ai/): near-black petrol, restrained teal and ice accents, and the Avenir Next typeface stack. The original owner-supplied logo is preserved as an asset. Text and score bars in the infographic are laid out deterministically on a shared 0–100 scale; the decorative background contains no benchmark data.

---

<p align="center">
  <strong><a href="https://www.nixan.ai/">NIXAN AI</a></strong><br>
  Applied Intelligence<br><br>
  <a href="https://nixanlamburov.github.io/bulgarian-law-case-benchmark/">Explore the benchmark</a>
  &nbsp; · &nbsp; <a href="https://www.nixan.ai/">www.nixan.ai</a>
</p>
