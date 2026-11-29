import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AchLLM",
  description:
    "An experimental, untrained phone-native language-model architecture by Asif Iqbal. No checkpoint and no production model.",
};

export default function AchLlmPage() {
  return (
    <article>
      <header className="study-hero">
        <div className="page">
          <a className="back" href="/#experiment">
            Back to work
          </a>
          <p className="eyebrow">Experimental · not trained</p>
          <h1>AchLLM is a design, not a model that speaks.</h1>
          <p className="lede">
            The repository holds a PyTorch architecture aimed at a phone-sized language model. No training run has produced a checkpoint here. Nothing on this page is a measured loss, a demo, or a product.
          </p>
          <div className="cta">
            <a className="btn primary" href="https://github.com/Asif2902/AsifLlm">
              GitHub · Asif2902/AsifLlm
            </a>
          </div>
        </div>
      </header>

      <div className="on-paper">
        <div className="page essay">
          <section className="section">
            <p className="eyebrow">What is in the repository</p>
            <h2>Modules, scripts, and tests. No weights.</h2>
            <div className="prose">
              <p>
                The public history is one commit, 2 May 2026: “Initial commit: AchLLM 800M model with BitLinear, Mamba-2, GQA, MoE.” The tree contains the model package, a YAML config, training scripts for pretraining, supervised fine-tuning, DPO, and the prefix router, plus <code>generate.py</code> and a GGUF export script. Both inference scripts expect a checkpoint path. The repository has no checkpoint directory.
              </p>
              <p>
                The implemented blocks are a ternary BitLinear layer, a Mamba-2 block, grouped-query attention with ALiBi and QK-norm, a sparse mixture of experts, a prefix router, a speculative draft head, and an <code>AchLLM</code> module that stacks them. Unit tests cover those pieces. I have not run the tests for this page, and a passing shape test would still not be a trained model.
              </p>
              <p>
                I wrote this as an experiment in a small, inspectable language-model stack. It is unfinished. It should not be described as trained, quantized for a phone, or ready to run.
              </p>
            </div>
          </section>

          <section className="section">
            <p className="eyebrow">The specs do not agree</p>
            <h2>Three files describe three shapes.</h2>
            <div className="prose">
              <p>
                The README states design targets of about 800 million parameters, about 120 million active per token, under 500 MB of RAM, and about 180 MB on disk. Those numbers are not a count I measured from a built model. The YAML and the Python defaults also disagree with each other, so this page does not pick one of them as the architecture.
              </p>
            </div>
            <table className="compare">
              <thead>
                <tr>
                  <th>Source</th>
                  <th>What it says</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>README</td>
                  <td>About 800M parameters, about 120M active, 8 experts with top-1 routing, 32,000-token vocabulary, 4,096-token context. A training target of 50 billion tokens is also in the YAML.</td>
                </tr>
                <tr>
                  <td>configs/achlm_800m.yaml</td>
                  <td>Hidden size 1024, 24 blocks, 8 experts, top-1, vocabulary 32,000, context 4,096. Mixture-of-experts blocks at 12 and 20. Attention at 5, 11, 18, and 23.</td>
                </tr>
                <tr>
                  <td>model/config.py defaults</td>
                  <td>Hidden size 896, 24 blocks, 20 experts, top-2 while training and top-1 at inference, eight mixture-of-experts layers, attention at the same four positions. The prefix router has four task classes.</td>
                </tr>
              </tbody>
            </table>
            <p className="note">
              Until those files describe one model, and until a training run leaves a checkpoint, AchLLM stays an experiment. The live work is AchSwap.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
