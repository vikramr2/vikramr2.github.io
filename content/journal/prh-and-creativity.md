---
title: The Platonic Representation Hypothesis, Society, and Creativity
date: 12/20/2026
---

**Suppose there is a universal model of reality. Is there meaning to our unique perspectives of said reality? If so, what?**

In the modern context, this question takes relevance in the form ***<span class="info-hover">if AI ends up knowing the world better than we do, do our ways of seeing it still matter?<span class="info-hover-card">tl;dr my answer: yes absolutely but stick around to see why ;)</span></span>*** Let's get something straight here though... the idea of AI turning into the all knowing machines from <span class="info-hover">science fiction<span class="info-hover-card">Some examples:<span class="info-hover-item">Deep Thought from <i>The Hitchhiker's Guide to the Galaxy</i></span><span class="info-hover-item">Multivac from Asimov's short stories</span></span></span> seems a bit farfetched. However, I do believe we can learn a lot from conducting philosophical thought experiments in these potentially fictional hypotheticals, especially given the current buzz surrounding AI.

Recently, there has been a lot of debate on this idea called the Platonic Representation Hypothesis (PRH). The "Plato" in Platonic comes from Plato's allegory of the cave: prisoners who have only ever seen shadows on a wall take them for reality, while the real things casting them sit outside the cave. It states that AI models as they get better are converging to a single model of reality.

One thing I want to get clear here is that this journal entry is not going to be a technical deepdive into whether I think the PRH is true or not. More so, it'll be a personal philosophized stream-of-consciousness into the question of ***if it were true, what does it mean for <span class="info-hover">us?<span class="info-hover-card">Not the big AI folks, us, the regular schmegular people who just happen to use AI at least from time to time</span></span>***

**A little bit of background:**

For anyone outside the AI/ML community, AI generally works by representing things as vectors. You can think of this like every word, phrase, image, or frame being placed somewhere on a coordinate grid. With that, the PRH is generally shown in cases where models that work with visuals (video or images) will represent similar images the same way a text model representing their their textual counterparts similarly. This is what's called *cross-modal convergence*. Now, if two different LLMs from two different labs start to represent things the same way, this is called *cross-model convergence*. The PRH in simple terms states that both of these things are happening as AI gets better. Below are both the formal definition and conceptual visualizations of convergence.

**Platonic Representation Hypothesis (PRH)**: "*Neural networks, trained with different objectives on different data and modalities, are converging to a shared statistical model of reality in their representation spaces.*" (Huh et. al., 2024)

<!-- include: figures/convergence.html -->


**The PRH Debates**

[Wang et al.'s essay](https://www.sophielwang.com/prh-debates.pdf) has a very clean summarization of the recent debate around this question. The essay has even gone as far as to categorize the debate into multiple sub-debates. I've created a graphical [visualization](https://vikramramavarapu.org/prh_citation_network/) for which I'm currently working on labeling argumentative relationships between the different players in the debate.

There are a lot of questions the PRH debate gives rise to. The first obvious question is the hypothesis itself: are models truly converging, and what does 'convergence' really mean in <span class="info-hover">practice<span class="info-hover-card">Yeah there's a visualization above showing *some* idea of what convergence is but those were toy examples. The real world is *far* more complex</span></span>? Now we're getting to some juicier questions: if there is convergence, is it to <span class="info-hover">'reality'<span class="info-hover-card">and how do we even define reality?</span></span>, or just to whatever data is available on the internet? Let's get a bit warmer... if convergence goes beyond alignment (how similar two models' representations are), and at least means *something* about reality, a "universal model" so to speak, there is a huge open question of what this means for everyone in that universe. This is the question I'm interested in exploring here: if there is a known universal representation of reality, then what even is the value in having each of our own unique perspectives, which we've relied on sharing with each other to survive in and understand the world around us?

Here's how I see these questions branching:

<!-- include: figures/prh-flowchart.html -->

**Case 0: PRH is false**

For the sake of this essay, we'll pay much less attention to this case, mainly because if the PRH is false, the upper bound on societal impact is much lower, simply making this a much less interesting case. Moreover, in my opinion, there is too much evidence against this to consider it seriously.

**Case 1: PRH is true, but convergence is not necessarily to 'reality'**

Let's start with the tamer branch of the flowchart: the PRH holds, but its implications stay within AI/ML. What are those implications? [The original paper that coined the PRH](https://arxiv.org/pdf/2405.07987) point out a big one themselves: training data can be shared across modalities. If vision and language models are converging to the same representation, then text should help train a vision model, and images should help train a language model. They note this is already common practice: many vision models are fine-tuned from pretrained language models.

Another is that separately trained models become easy to connect. Some argue that even today's modest alignment scores are enough for practical uses, such as:

* matching images to captions using vision and text encoders that were trained separately ([Norelli et al., 2023](https://arxiv.org/abs/2210.01738); [Schnaus et al., 2025](https://arxiv.org/abs/2503.24129))
* translating embeddings from one text model's space into another's without any paired data ([Jha et al., 2025](https://arxiv.org/abs/2505.12540))
* transferring steering directions and factual knowledge between models with a single rotation of one model's representation space ([Cheng et al., 2026](https://hazyresearch.stanford.edu/blog/2026-11-25-platos-key); [Murphy and Brostow, 2026](https://arxiv.org/abs/2611.33304))

So in principle, what one model has learned could be carried over to a different one without retraining either.

***But even this branch has a social side*** through how people use AI. Studies have found that while AI assistance can enhance an individual's output, work produced with AI is more similar from person to person than work produced without it ([Doshi and Hauser, 2024](https://www.science.org/doi/10.1126/sciadv.adn5290); [Beaty and DiStefano, 2026](https://www.psyarxiv.org/preprint/wkbms/v1)). This is known as the "homogenization effect": each person's output may improve, but the collection as a whole becomes less diverse. In other words, it's not just the models that converge; the people using them start to as well. So in this case, human guidance becomes more and more important as models improve, and we need to properly learn how to collaborate rather than offload. This is true especially in AI-assisted creative spaces where work is less procedural.

**Case 2: Convergence is to 'reality'**

Many great minds have debated the meaning of reality across millennia, and across cultures. There's a nice spectrum that spans the different pieces of this extended debate that goes beyond AI. One side of this spectrum seems to argue that there is an objective reality that is *unique*, but the other side says that there are *multiple* perfectly valid realities. If you're wondering, why a spectrum and not just a categorization? It might help to go through some examples to get an idea. You can navigate through an interactive organization of philosophies on reality as they fit on the spectrum from singularity to pluralism. The designation I made for these philosophies on this spectrum may seem a bit arbitrary, but I tried to follow these rules:

* If reality is defined by the philosophy to be an absolute singularity, it belongs on the left.
* If each perceived reality is valid, but a piece of or view into a more objective singular reality, it belongs on the middle, and how far left or right is decided by how clearly defined that singular reality underneath is.
* If reality is defined merely by the perspectives of those living in it, making it plural, it belongs on the right.

<!-- include: figures/reality-spectrum.html -->

Okay great, now we have a spectrum for different perspectives on reality, but what does this mean in terms of AI and the PRH? The answer lies in what said 'convergence' to reality looks like? And what does the connection between these philosophies, AI, and PRH imply societally?

***2.1 Implications for the PRH***

Let's answer the former first. In the case of the left side of the perspective, convergence would work much like the way the PRH literature originally showed: world model representations converging to a single geometry. In the case of the right side is where this gets a bit more interesting. Multiple realities form a distribution or manifold, and as models get better, it could very well be that as models scale, representations are converging to represent this manifold, much like how a diffusion model would implicitly represent a manifold of valid images.

What the middle looks like is less clear, but Wang et al.'s essay already lays out a spectrum of shared structure within the PRH itself: from shared local neighborhoods at one end, through shared global relationships, to fully converged metric geometry at the other. Let's put it in the onion, tomato and cookie example from earlier, and throw in a cake that sits right next to the cookie. If each item's closest neighbor stays the same in every representation (onion next to tomato, cookie next to cake), even if the pairs end up in completely different places, that is *local* structure preservation. If the far-apart relationships also hold, say, tomato (technically a fruit) stays a bit closer to the desserts than onion does, even if every distance gets stretched or squished, then that is *global* structure preservation. Finally, if they all form the exact same shape, distances and all, just possibly rotated or flipped, then that is *metric geometric* convergence, the most absolute of them all.

Going off my earlier definition of the middle ground (different views or pieces of perception, with an objective layer underneath of varying clarity), the middle could mean that realities partially overlap in structure. How clearly defined that overlap is would then come down to which level of shared structure it reaches: local, global, or metric.

<!-- include: figures/ai-spectrum.html -->

***2.2 Implications for Society***

We're getting warmer to the core question of this entry. Now that we've grounded representation a bit under this hypothetical of true model convergence towards reality, it's time to move closer to what this may mean for us. I've divided this section into two important pieces: creativity and connection.

***2.2.1 The importance of creativity***

If there's anything that seems to belong to any representation of reality, it's the fact that reality itself will be different tomorrow. 65 million years ago, the representation of reality included the existence of dinosaurs and, in the more rightward representations, potentially the perspectives from their world models too. Today, we experience something completely different, with perspectives from organisms, such as us, that didn't even exist then. Everything acts on its environment, and in shaping it, reshapes reality itself. This holds regardless of representation: in a single geometry, actors within the geometry shape it over time. In an overlapping representation, individuals shape their own reality, which in turn shapes the overlap. Finally, in a manifold representation, individuals shape the manifold through their own reality. In short, reality, no matter the representation, is dynamic, not static, and those living within it shape it.

Great, but this is just another prose about representation. What about society and individual creativity? The thing is, the dynamic reality framework aligns pretty well with Margaret Boden's views on creativity. Boden designates creativity into three groups:

* *Combinatorial*: Combining two existing pieces to make something new.
* *Explorative*: Exploring and exploiting the rules of an existing creative space in new ways to make something new.
* *Transformative*: <span class="info-hover">Expanding the boundaries of a creative space in order to create something new.<span class="info-hover-card">Breaking rules is super important!</span></span>

In each case, the creative iteratively shapes reality, be it their own or universal.

***2.2.2 The importance of connection***

Reality isn't only shaped one creator at a time. Part of the reality we live in is social. I first came across the idea of the "social reality" in Lisa Feldman Barrett's How Emotions Are Made (2017), which uses it to argue that emotions themselves are partly social reality. Let me explain what this is a bit further. The Social Construction of Reality (1966), Peter Berger and Thomas Luckmann argue that society is a human product that continuously shapes, and is shaped by, its members. What makes that shared reality possible is collective intentionality: the capacity of minds to be jointly directed at the same goal, object, or state of affairs, like two people carrying a table upstairs together. John Searle took this further: things like money and borders are real precisely because we collectively treat them as real, a concept called "collective intentionality". This brings forth the importance of connection.

I see connection as having two overlapping pieces: *expression* and *interpretation*.

***Expression:*** In the rightward areas, our realities aren't pieces of an objective reality; they are it, so our own realities directly shape the whole. Our creative views automatically have a home, and every interpretation is perfectly real. Expression, then, isn't what makes our reality count. It's what keeps it from being a closed world. Without it, each of us lives in our own Umwelt, as real and as sealed off as the tick's. Expression is how realities reach each other, and as Nietzsche and Anekāntavāda put it, the more different eyes we bring, the more complete our picture becomes. In the leftward areas, there is more rigidity. We can't simply declare a new reality; we have to use expression and collective intentionality as tools to shape the parts of reality that are ours to shape. So on the right, expression connects our realities, and on the left, it changes reality itself.

***Interpretation:*** When I think of a good model, I think of something that does well on two fronts: compression and realism. Both of these face a tradeoff. In ML spaces, we call this the *bias-variance tradeoff*. When a model compresses too much, the model becomes unrealistic. If the model is too realistic, it doesn't compress, and therefore captures noise, and as a side effect it becomes less interpretable. If the hypothetical universal model didn't have a compression aspect, it would simply be an identity function of reality itself, <span class="info-hover">thus taking us back to square one in terms of our understanding.<span class="info-hover-card">We've seen this somewhat in these insanely long AI proofs of unsolved math problems that have been coming out recently.</span></span>. The hypothetical universal model, has the word 'universal', therefore containing information beyond what matters and makes sense to us. Even if this model was optimal on compression, universality would serve as a constraint and would indubitably make it more complex than needed. Our interpretations serve as further compressors <span class="info-hover">for the sake of communication and understanding in us and those around.<span class="info-hover-card">Ironically, this very blogpost went through multiple iterations, passing it to friends of various backgrounds, to ensure that I'm not just spewing gatekept AI jargon.</span></span>

**So, is there meaning to our unique perspectives if a universal model of reality exists?** I think yes.

In my opinion, reality is dynamic, so whatever that universal model may be, it's a model of a moving target, and we are part of what moves it. Our perspectives matter in how we share them with each other, and therefore how they shape the very reality the model converges to. On the more plural end, that means expanding each other's realities; on the more singular end, it means using our collective intentions to change the parts of reality that are ours to change. Either way, creativity and connection are the key to shaping the reality we live in.

<figure class="journal-figure">
  <img src="content/journal/figures/hope.gif" alt="Animated drawing of a giant syringe labeled HOPE being injected into a straining, muscular man's shoulder">
</figure>

The risk might not be that a universal model makes our perspectives meaningless. It's that we stop communicating them to each other.

<!-- include: figures/prh-references.html -->


**#ViksJournal**
