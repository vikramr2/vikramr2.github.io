---
title: CM++ - A Pipeline for Well-Connected Community Detection
venue:
  - Journal of Open Source Software (JOSS) (2024)
  - PLOS Complex Systems (2024)
image: assets/cm_pp_overview.png?v=2
imageAlt: CM++ Pipeline
interests: [Scalable Graph Algorithms]
---

**Vikram Ramavarapu**, [Fabio Ayres](https://www.linkedin.com/in/fabio-ayres-72a55427/?originalSubdomain=br), [Minhyuk Park\*](https://minhyukpark.com/), [Vidya Kamath Pailodi](https://www.linkedin.com/in/kamathvidyapailodi/), [João Alfredo Cardoso Lamy](https://alfredjynx.github.io/), [Tandy Warnow](https://tandy.cs.illinois.edu/), [George Chacko](https://sites.google.com/view/chackogroup/home)
*Journal of Open Source Software (JOSS) (2024)*
[[Paper](https://joss.theoj.org/papers/10.21105/joss.06073.pdf)]

[Minhyuk Park\*](https://minhyukpark.com/), [Yasamin Tabatabaee\*](https://ytabatabaee.github.io/), **Vikram Ramavarapu\***, [Baqiao Liu](https://runeblaze.github.io/), [Vidya Kamath Pailodi](https://www.linkedin.com/in/kamathvidyapailodi/), [Rajiv Ramachandran](https://www.linkedin.com/in/rajiv-ramachandran/), [Dmitriy Korobskiy](https://www.linkedin.com/in/dkroot/), [Fabio Ayres](https://www.linkedin.com/in/fabio-ayres-72a55427/?originalSubdomain=br), [George Chacko](https://sites.google.com/view/chackogroup/home), [Tandy Warnow](https://tandy.cs.illinois.edu/)
*PLOS Complex Systems (2024)*
[[Paper](https://journals.plos.org/complexsystems/article?id=10.1371/journal.pcsy.0000009)]

Community detection is the process of partitioning a very large graph into smaller "meso-scale" subgraphs. The definition of a "good" community is very amorphous. As such we created a generalizable community detection pipeline that allows users to switch between stages of operations (community detection with their specified algorithm, size filtering, tree filtering, statistics computation). We also created a stage in the pipeline that "chisels" computed communities into well-connected communities (illustrated below) through pruning and mincut operations.

<a href="https://illinois-or-research-analytics.github.io/cm_pipeline/" class="btn btn-primary">Go to Docs Page!</a>
<a href="https://github.com/illinois-or-research-analytics/cm_pipeline" class="btn btn-primary">View Source Code!</a>
