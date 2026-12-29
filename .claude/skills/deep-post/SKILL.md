---
name: deep-post
description: 주제나 아이디어 하나로 강의·심층 글을 만든다. 개요, 조사, 정리, 설계, 시각화, 집필, 독립 채점, 병합까지 필요한 단계만 돈다. "블로그 글 써줘", "이 주제로 심층 글", "이 글 다시 평가하고 고쳐줘"에 쓴다. 매일 나가는 뉴스 글은 ops/blog-harness를 쓴다.
---

작업 폴더는 `spaceship-ui`다. 작업표는 저장소 밖(스크래치)에 `job.json`으로 둔다. 모양은 `ops/deep-post/example.job.json`을 따른다.

이 한 가지를 되풀이한다.

```bash
node ops/deep-post/deep-post.mjs next job.json
```

나온 `run`만 한다. 여러 개면 함께 돌린다. 결과를 `job.json`에 적고 다시 `next`를 부른다. 단계 순서를 미리 정하지 않는다.

- `by: code`: 명령으로 끝낸다. 모델에게 묻지 않는다.
- `by: main`: 이 세션이 한다. 개요·정리·설계·집필은 맥락이 같으므로 다른 에이전트에게 넘기지 않는다.
- `by: agent`: 적힌 에이전트를 적힌 모델로 부른다. `ask`, `alreadyRead`, 필요한 작업표 조각만 준다. 전체 대화나 원고를 붙이지 않는다.

조사가 필요 없는 트랙은 `skipTracks`에 이유를 적고 끈다. 이미 쓴 글을 고칠 때는 `entry: "revise"`로 시작한다. 그러면 계획과 조사를 건너뛴다.

## 채점과 병합

1. 원고가 바뀔 때마다 `hash`로 `state.contentSha256`을 갱신한다.
2. 첫 채점과 병합 직전 채점은 **다른 세션**이 글 전체를 읽는다. 사이의 채점은 `changed`가 알려 준 절만 읽는다.
3. 고친 뒤에는 `decide`를 부른다. `revert-and-stop`이면 바로 앞 판으로 되돌리고 멈춘다.
4. `merge`가 `PASS`일 때만 병합한다. 점수를 적거나 고쳐서 통과시키지 않는다.

집필 규칙은 `docs/post-authoring.md`와 시리즈의 `MASTER.md`를 따른다.
