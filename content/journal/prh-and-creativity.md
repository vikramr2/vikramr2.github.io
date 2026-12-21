---
title: The Platonic Representation Hypothesis, Society, and Creativity
date: 12/20/2026
---

**Suppose there is a universal model of reality. Is there meaning to our unique, creative perspectives of said reality? If so, what?**

Recently I've been doing a deep dive on the literature and debate surrounding the Platonic Representation Hypothesis (PRH). The majority of the pieces I will be discussing come from two papers:

* The original PRH paper ([Huh et al., 2024](https://arxiv.org/pdf/2405.07987))
* Essay on the recent debates surrounding the PRH ([Wang et al., 2026](https://www.sophielwang.com/prh-debates.pdf))

Before I go any deeper, let's first define what the PRH even is:

**Platonic Representation Hypothesis (PRH)**: "*Neural networks, trained with different objectives on different data and modalities, are converging to a shared statistical model of reality in their representation spaces.*" (Huh et. al., 2024)

<figure class="journal-figure">
  <img src="content/journal/figures/prh.png" width="420" alt="Diagram: an underlying scene Z, a blue cone and a red sphere, is observed both as an image X and as the caption Y, 'A red sphere next to a blue cone'; an image model and a text model each map their observation to a representation">
  <figcaption>Images (X) and text (Y) as projections of a common underlying reality (Z). Figure 1 from <a href="https://arxiv.org/pdf/2405.07987">Huh et al., 2024</a>.</figcaption>
</figure>

Wang et al.'s essay has a very clean summarization of the recent debate around this question. The essay has even gone as far as to categorize the debate into multiple sub-debates. I've created a graphical [visualization](https://vikramramavarapu.org/prh_citation_network/) for which I'm currently working on labeling argumentative relationships between the different players in the debate.

There are a lot of questions the PRH debate gives rise to. The first obvious question is the hypothesis itself: are models truly converging, and what does 'convergence' even mean? Now we're getting to some juicier questions: if there is convergence, is it to <span class="info-hover">'reality'<span class="info-hover-card">and how do we even define reality?</span></span>, or just to whatever data is available on the internet? Let's get a bit warmer... if convergence goes beyond alignment (how similar two models' representations are), and at least means *something* about reality, a universal model so to speak, there is a huge open question of what this means for everyone and everything in that universe. This is the question I'm interested in exploring here: if there is a known universal representation of reality, then what even is the value in having each of our own unique perspectives, which we've relied on sharing with each other to survive?

Here's how I see these questions branching:

<!-- include: figures/prh-flowchart.html -->

**Case 0: PRH is false**

For the sake of this essay, we'll pay much less attention to this case, mainly because if the PRH is false, the upper bound on societal impact is much lower, simply making this a much less interesting case. Moreover, in my opinion, there is too much evidence against this to consider it seriously.

**Case 1: PRH is true, but convergence is not necessarily to 'reality'**

Let's start with the tamer branch of the flowchart: the PRH holds, but its implications stay within AI/ML. What are those implications? Huh et al. point out a big one themselves: training data can be shared across modalities. If vision and language models are converging to the same representation, then text should help train a vision model, and images should help train a language model. They note this is already common practice: many vision models are fine-tuned from pretrained language models.

Another is that separately trained models become easy to connect. Wang et al. argue that even today's modest alignment scores are enough for practical uses, such as:

* matching images to captions using vision and text encoders that were trained separately (Norelli et al., 2023; Schnaus et al., 2025)
* translating embeddings from one text model's space into another's without any paired data (Jha et al., 2025)
* transferring steering directions and factual knowledge between models with a single rotation of one model's representation space (Cheng et al., 2026; Murphy and Brostow, 2026)

So in principle, what one model has learned (say, a Qwen model) could be carried over to a different one (say, a Gemma model) without retraining either.

But even this branch has a social side through how people use AI. Studies have found that while AI assistance can enhance an individual's output, work produced with AI is more similar from person to person than work produced without it (Doshi and Hauser, 2024; Beaty and DiStefano, 2026). This is known as the "homogenization effect": each person's output may improve, but the collection as a whole becomes less diverse. In other words, it's not just the models that converge; the people using them start to as well. So in this case, human guidance becomes more and more important as models improve, and we need to properly learn how to collaborate rather than offload. This is true especially in AI-assisted creative spaces where work is less procedural.

**Case 2: Convergence is to 'reality'**

Many great minds have debated the meaning of reality across millennia, and across cultures. There's a nice spectrum that spans the different pieces of this extended debate that goes beyond AI. One side of this spectrum seems to argue that there is an objective reality that is *unique*, but the other side says that there are multiple perfectly valid realities. If you're wondering, why a spectrum and not just a categorization? It might help to go through some examples to get an idea. You can navigate through an interactive organization of philosophies on reality as they fit on the spectrum from singularity to pluralism. The designation I made for these philosophies on this spectrum may seem a bit arbitrary, but I tried to follow these rules:

* If reality is defined by the philosophy to be an absolute singularity, it belongs on the left.
* If each perceived reality is valid, but a piece of or view into a more objective singular reality, it belongs on the middle, and how far left or right is decided by how clearly defined that singular reality underneath is.
* If reality is defined merely by the perspectives of those living in it, making it plural, it belongs on the right.

<!-- include: figures/reality-spectrum.html -->

Okay great, now we have a spectrum for different perspectives on reality, but what does this mean in terms of AI and the PRH? The answer lies in what said 'convergence' to reality looks like? And what does the connection between these philosophies, AI, and PRH imply societally?

***2.1 Implications for the PRH***

Let's answer the former first. In the case of the left side of the perspective, convergence would work much like the way the PRH literature originally showed: world model representations converging to a single geometry. In the case of the right side is where this gets a bit more interesting. Multiple realities form a distribution or manifold, and as models get better, it could very well be that as models scale, representations are converging to represent this manifold, much like how a diffusion model would implicitly represent a manifold of valid images.

What the middle looks like is less clear, but Wang et al.'s essay already lays out a spectrum of shared structure within the PRH itself: from shared local neighborhoods at one end, through shared global relationships, to fully converged metric geometry at the other. Going off my earlier definition of the middle ground (different views or pieces of perception, with an objective layer underneath of varying clarity), the middle could mean that realities partially overlap in structure. How clearly defined that overlap is would then come down to which level of shared structure it reaches: local, global, or metric.

<!-- include: figures/ai-spectrum.html -->

***2.2 Implications for Society***

If there's anything that seems to belong to any representation of reality, it's the fact that reality itself will be different tomorrow. 65 million years ago, the representation of reality included the existence of dinosaurs and, in the more rightward representations, potentially the perspectives from their world models too. Today, we experience something completely different, with perspectives from organisms, such as us, that didn't even exist then. Everything acts on its environment, and in shaping it, reshapes reality itself. This holds regardless of representation: in a single geometry, actors within the geometry shape it over time. In an overlapping representation, individuals shape their own reality, which in turn shapes the overlap. Finally, in a manifold representation, individuals shape the manifold through their own reality. In short, reality, no matter the representation, is dynamic, not static, and those living within it shape it.

Great, but this is just another prose about representation. What about society and individual creativity? The thing is, the dynamic reality framework aligns pretty well with Margaret Boden's views on creativity. Boden designates creativity into three groups:

* *Combinatorial*: Combining two existing pieces to make something new.
* *Explorative*: Exploring and exploiting the rules of an existing creative space in new ways to make something new.
* *Transformative*: Expanding the boundaries of a creative space in order to create something new.

In each case, the creative iteratively shapes their own reality.

Moreover, reality isn't only shaped one creator at a time. Part of the reality we live in is social. I first came across the idea of the "social reality" in Lisa Feldman Barrett's How Emotions Are Made (2017), which uses it to argue that emotions themselves are partly social reality. Let me explain what this is a bit further. The Social Construction of Reality (1966), Peter Berger and Thomas Luckmann argue that society is a human product that continuously shapes, and is shaped by, its members. What makes that shared reality possible is collective intentionality: the capacity of minds to be jointly directed at the same goal, object, or state of affairs, like two people carrying a table upstairs together. John Searle took this further: things like money and borders are real precisely because we collectively treat them as real, a concept called "collective intentionality".

In the rightward areas, our realities aren't pieces of an objective reality; they are it, so our own realities directly shape the whole. Our creative views automatically have a home, and every interpretation is perfectly real. Expression, then, isn't what makes our reality count. It's what keeps it from being a closed world. Without it, each of us lives in our own Umwelt, as real and as sealed off as the tick's. Expression is how realities reach each other, and as Nietzsche put it, the more different eyes we bring, the more complete our picture becomes. In the leftward areas, there is more rigidity. We can't simply declare a new reality; we have to use expression and collective intentionality as tools to shape the parts of reality that are ours to shape. So on the right, expression connects our realities, and on the left, it changes reality itself.

**So, is there meaning to our unique, creative perspectives if a universal model of reality exists?** I think yes.

In my opinion, reality is dynamic, so whatever that universal model may be, it's a model of a moving target, and we are part of what moves it. Our perspectives matter in how we share them with each other, and therefore how they shape the very reality the model converges to. On the more plural end, that means expanding each other's realities; on the more singular end, it means using our collective intentions to change the parts of reality that are ours to change. Either way, expression and connection are the key to shaping the reality we live in.

<figure class="journal-figure">
  <img src="content/journal/figures/hope.gif" alt="Animated drawing of a giant syringe labeled HOPE being injected into a straining, muscular man's shoulder">
</figure>

The risk might not be that a universal model makes our perspectives meaningless. It's that we stop expressing them.

<!-- include: figures/prh-references.html -->


**#ViksJournal**
