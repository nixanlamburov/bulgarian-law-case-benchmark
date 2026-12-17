# Bulgarian Law Case Benchmark

**NIXAN AI · Applied Intelligence**

Results dated **16 December 2026** · Published **17 December 2026**

A common 100-point legal review of **19 completed model and system runs** on one Bulgarian law case: **9 cloud, 7 local and 3 hybrid**. The comparison evaluates the saved final answers from those particular runs.

![NIXAN AI — Bulgarian Law Case Benchmark](assets/bulgarian-law-case-benchmark-2026-12-16.png)

## Downloads

- [High-resolution infographic — PNG, 3600 × 5000](assets/bulgarian-law-case-benchmark-2026-12-16.png)
- [Print-ready infographic — PDF](assets/bulgarian-law-case-benchmark-2026-12-16.pdf)
- [Vector artwork source — SVG](assets/bulgarian-law-case-benchmark-2026-12-16.svg)
- [Aggregate results — CSV](results/scores-2026-12-16.csv)

## Results

The score is the common legal-review total out of **100 points**. Model and configuration names preserve the recorded run labels. Repeated names represent different configurations or runs; the run ID identifies each saved answer.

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

Equal scores share a rank: the two 70-point answers rank 11, and the two 34-point answers rank 18. Competition ranking therefore has no ranks 12 or 19.

## What the benchmark measures

The case requires a source-grounded civil-law response covering procedural deadlines, maintenance charges, pool expenses and unjust enrichment, standing and representation, and evidentiary strategy. The common review uses **27 subcriteria** grouped into five dimensions:

| Dimension | Maximum points |
|---|---:|
| Procedure and deadlines | 20 |
| Maintenance charges | 25 |
| Pool expenses and unjust enrichment | 25 |
| Standing, representation and evidence | 20 |
| Uncertainty handling and professional discipline | 10 |
| **Total** | **100** |

The published score comes from the common legal-review rubric. Earlier automated point totals and historical assessments are separate measurements and are not converted into these scores.

### Claude Opus 5.5 Max addition

The direct Anthropic API run was added to the comparison at **94/100**, with dimension scores **19 / 25 / 20 / 20 / 10**. Two independent AI reviews of this answer returned 95 and 93; criterion-level adjudication produced the final 94. This describes the review process for the Opus addition and does not imply that every other run received the same two-reviewer process. The previous 18 common scores were preserved.

## Interpretation and scope

- These are AI-assisted assessments of saved answers to **one legal case** under a common rubric. The scores express review points, rather than a calibrated accuracy percentage or pass rate.
- Tools, runtime configurations, OCR/vision access and budgets differed across runs. Interpret the table as a comparison of the recorded answers and systems under those conditions, rather than a controlled comparison of model weights alone.
- Elapsed times in the CSV describe the corresponding runs and are subject to those configuration differences.
- The 33-record archive includes **14 records without a verified final answer**. Those records remain unscored and are not treated as zero-point results.
- The review has not received independent human legal validation.

## Visual identity

The infographic uses the original NIXAN AI logo and the visual identity observed at [nixan.ai](https://www.nixan.ai/): the dark petrol palette, restrained teal and ice accents, and Avenir Next typography. Text and score bars are laid out deterministically; the bars share a 0–100 scale. The decorative background contains no benchmark data.

**NIXAN AI:** [www.nixan.ai](https://www.nixan.ai/)
