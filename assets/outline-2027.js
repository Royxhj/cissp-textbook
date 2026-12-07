window.CISSP_2027 = {
  weight: { D1: 13.6, D2: 12, D3: 12.8, D4: 12.8, D5: 13.6, D6: 11.2, D7: 12.8, D8: 11.2 },
  questions: [
    {
      i: 'D1.1-2027-01', t: 'D1.1', s: 'ai-ethics', sh: 'AI 윤리와 책임',
      ty: '최선의선택', d: '상',
      qk: '채용 모델은 목표 정확도를 달성했지만 특정 집단의 적격 지원자를 더 자주 탈락시킵니다. 출시 결정 전에 무엇을 해야 합니까?',
      qe: 'A hiring model meets its accuracy target but rejects qualified applicants in one group more often. What should happen before the release decision?',
      ck: { A: '전체 정확도 기준을 높여 모델을 다시 평가한다.', B: '집단별 영향을 검증하고 사람이 검토할 절차를 정한다.', C: '채용 결정에 쓰인 모델 버전과 입력을 보존한다.', D: '지원자가 기준을 확인할 수 있도록 사용 사실을 알린다.' },
      ce: { A: 'Raise the overall accuracy threshold and reassess the model.', B: 'Validate group-level impacts and establish a human review process.', C: 'Retain the model version and inputs used in hiring decisions.', D: 'Disclose model use so applicants can review the criteria.' },
      a: 'B', r: '관찰된 편향의 영향을 검증하고, 사람의 재검토·이의 제기 경로를 마련해야 출시 위험을 평가할 수 있습니다.',
      w: { A: '평균 정확도가 높아져도 같은 집단의 오류율은 높게 남을 수 있습니다.', C: '추적성은 높아지지만 영향을 검증하거나 오류를 바로잡는 절차가 생기지는 않습니다.', D: '투명성은 도움이 되지만 편향 대응과 재검토 절차가 필요합니다.' }
    },
    {
      i: 'D1.11-2027-01', t: 'D1.11', s: 'governance', sh: '거버넌스의 지속 운영',
      ty: '시나리오', d: '중',
      qk: '핵심 협력사의 평판이 최근 사고 이후 악화됐습니다. 계약 갱신 심사에서 평판을 어떻게 활용해야 합니까?',
      qe: 'A critical supplier’s reputation has declined after a recent incident. How should the renewal review use this information?',
      ck: { A: '평판을 재평가의 계기로 삼고 시정 증거와 이행 계획을 확인한다.', B: '기존 인증서가 유효한 동안에는 다음 계약 때까지 판단을 보류한다.', C: '비슷한 공급업체의 평판 점수를 기준으로 보험 한도를 조정한다.', D: '갱신 조건으로 사고 홍보와 고객 안내 계획을 먼저 요구한다.' },
      ce: { A: 'Use it to trigger reassessment and verify corrective evidence and milestones.', B: 'Defer reassessment until the next contract if its certificate remains valid.', C: 'Adjust insurance limits using peer suppliers’ reputation scores.', D: 'Make a communications and customer notice plan the first renewal condition.' },
      a: 'A', r: '평판은 위험 신호입니다. 사고의 영향, 검증 가능한 개선과 계약 후 모니터링을 바탕으로 잔여위험을 판단합니다.',
      w: { B: '사고는 인증 유효기간과 별개로 위험을 다시 볼 계기입니다.', C: '보험 한도는 실제 원인과 개선 상태를 보여주지 않습니다.', D: '커뮤니케이션 계획만으로 통제와 개선의 효과를 평가하기 어렵습니다.' }
    },
    {
      i: 'D2.6-2027-01', t: 'D2.6', s: 'cnapp', sh: 'CNAPP와 데이터 보호 도구',
      ty: '시나리오', d: '중',
      qk: '여러 클라우드에서 공개 자산과 과도한 권한, 실행 중인 워크로드의 취약점을 관련 자산과 묶어 우선순위를 매기려 합니다. 어떤 도구 범주가 가장 적합합니까?',
      qe: 'A team wants to prioritize public exposure, excessive permissions, and runtime workload vulnerabilities in context across multiple clouds. Which category best fits?',
      ck: { A: 'CASB', B: 'DLP', C: 'CNAPP', D: 'DRM' },
      ce: { A: 'CASB', B: 'DLP', C: 'CNAPP', D: 'DRM' },
      a: 'C', r: 'CNAPP는 클라우드 자산 설정, 워크로드 보호, 권한 등 여러 관점의 위험을 연결하는 플랫폼 범주입니다.',
      w: { A: 'CASB는 주로 클라우드 서비스 사용과 접근에 정책을 적용합니다.', B: 'DLP는 민감정보의 이동과 반출을 식별·제한하는 데 초점을 둡니다.', D: 'DRM은 콘텐츠 사용 권한을 적용하는 데 초점을 둡니다.' }
    },
    {
      i: 'D2.5-2027-01', t: 'D2.5', s: 'asset-lifecycle', sh: '자산과 데이터의 수명주기',
      ty: '최선의선택', d: '상',
      qk: '지원 종료 서버를 교체합니다. 서버에는 법적 보존 대상 기록이 남아 있습니다. 무엇이 가장 적절합니까?',
      qe: 'An end-of-support server is being retired. It contains records subject to a legal hold. What is the best action?',
      ck: { A: '보존 해제 때까지 서버를 가동하고 지원 계약을 연장한다.', B: '기존 백업이 있다는 사실을 기록하고 서버를 즉시 정화 처리한다.', C: '서버를 물리 보관소로 이동하고 자산 상태를 퇴역으로 변경한다.', D: '보존 대상의 안전한 이전과 복원을 확인한 뒤 매체를 정화한다.' },
      ce: { A: 'Keep the server in service and extend support until the hold ends.', B: 'Document the existing backup and immediately sanitize the server.', C: 'Move the server to secure storage and mark the asset retired.', D: 'Verify secure transfer and restoration of held records before sanitizing the media.' },
      a: 'D', r: '보존 요구와 장비 퇴역을 모두 충족하려면 기록의 접근성과 무결성을 확인한 뒤 매체를 정화합니다.',
      w: { A: '보존이 원래 장비의 계속 가동을 의미하지는 않습니다.', B: '복원 가능성과 보존 범위를 검증해야 합니다.', C: '물리 보관만으로 기록의 장기 접근성과 관리가 확보되지는 않습니다.' }
    },
    {
      i: 'D3.6-2027-01', t: 'D3.6', s: 'pqc', sh: '양자내성 암호와 키 관리',
      ty: '최선의선택', d: '상',
      qk: '일부 고객 기록은 20년간 기밀성을 유지해야 합니다. 양자내성 암호 전환 계획을 세우기 위한 첫 조치는 무엇입니까?',
      qe: 'Some customer records must remain confidential for 20 years. What is the first step in planning a post-quantum migration?',
      ck: { A: '외부 서비스 인증서의 만료일을 일괄 단축해 교체를 앞당긴다.', B: '암호 사용처를 목록화하고 데이터의 기밀 유지 기간과 연결한다.', C: '교체 비용이 낮은 서비스부터 새 알고리즘을 우선 적용해 나간다.', D: '공급자가 제공하는 표준 지원 일정부터 계약에 넣는다.' },
      ce: { A: 'Shorten certificate lifetimes for all external services to speed replacement.', B: 'Inventory cryptographic use and map it to data confidentiality lifetimes.', C: 'Apply new algorithms to the least costly services first.', D: 'Start by adding vendor support schedules to contracts.' },
      a: 'B', r: '현재 암호 사용 위치, 데이터 기밀 수명, 상호운용 의존성을 알아야 전환 순서를 정할 수 있습니다.',
      w: { A: '인증서 수명 단축으로 전환 대상이나 장기 기밀 위험이 드러나지 않습니다.', C: '비용만으로는 위험 우선순위를 정할 수 없습니다.', D: '공급자 일정은 인벤토리와 함께 활용하는 정보입니다.' }
    },
    {
      i: 'D3.7-2027-01', t: 'D3.7', s: 'ai-threats', sh: '제로데이와 AI 위협',
      ty: '시나리오', d: '중',
      qk: '모델 팀은 외부에서 받은 학습 자료를 쓰고 있습니다. 자료 오염 위험을 직접 줄일 수 있는 통제는 무엇입니까?',
      qe: 'A model team uses externally sourced training data. Which control most directly reduces data poisoning risk?',
      ck: { A: '해당 데이터의 출처와 무결성을 검증한다.', B: '모델 응답을 서비스 로그에 추가한다.', C: 'AI 서비스에 기기 기반 인증을 적용한다.', D: '학습 인스턴스에서 송신 트래픽을 제한한다.' },
      ce: { A: 'Verify the provenance and integrity of the training data.', B: 'Add model responses to service logs.', C: 'Require device-based authentication to use the AI service.', D: 'Restrict outbound traffic from training instances.' },
      a: 'A', r: '학습 전에 출처와 변경 여부를 점검하면 오염된 데이터가 학습에 들어갈 가능성을 줄일 수 있습니다.',
      w: { B: '응답 로그는 운영 중 분석에 도움이 됩니다.', C: '서비스 접근을 제한해도 학습 자료의 신뢰성이 확보되지는 않습니다.', D: '전송 제한은 자료의 출처나 무결성을 검증하지 않습니다.' }
    },
    {
      i: 'D4.1-2027-01', t: 'D4.1', s: 'network-policy', sh: '소프트웨어 정의 보안',
      ty: '시나리오', d: '상',
      qk: '한 중앙 정책으로 여러 지점의 네트워크 경계 규칙을 관리합니다. 새 정책 배포 시 광범위한 접속 장애의 위험을 낮추려면 무엇을 해야 합니까?',
      qe: 'One central policy controls network boundaries across several sites. What best reduces the risk of widespread loss of connectivity during an update?',
      ck: { A: '배포 후 장애를 빠르게 탐지하도록 로그 수집 주기를 줄인다.', B: '경계 장비 이중화를 우선하고 같은 정책을 동시에 배포한다.', C: '검토된 정책을 제한된 지점에 배포하고 롤백을 검증한다.', D: '변경 창을 야간으로 옮기고 현장 담당자에게 통보한다.' },
      ce: { A: 'Collect logs more frequently to detect post-release outages.', B: 'Prioritize gateway redundancy and deploy the same policy simultaneously.', C: 'Roll out the reviewed policy to limited sites and verify rollback.', D: 'Move the change to an overnight window and notify site owners.' },
      a: 'C', r: '점진 배포는 결함의 영향 범위를 줄이고, 검증된 롤백은 장애 발생 후 복구 시간을 줄입니다.',
      w: { A: '탐지는 빨라지지만 동시에 장애가 날 수 있습니다.', B: '이중화된 장비가 같은 잘못된 정책을 받으면 함께 영향을 받습니다.', D: '업무 영향을 낮출 수 있으나 배포 범위와 복구 수단을 개선하지 않습니다.' }
    },
    {
      i: 'D4.3-2027-01', t: 'D4.3', s: 'network-policy', sh: '원격 근무',
      ty: '시나리오', d: '중',
      qk: '외부 지원 인력은 한 업무용 애플리케이션만 사용하고 내부 관리 시스템에는 접근할 필요가 없습니다. 원격 연결을 어떻게 설계합니까?',
      qe: 'A remote support team needs one business application and no access to internal management systems. How should remote connectivity be designed?',
      ck: { A: '인증서 기반 VPN을 열고 내부 서비스의 로그인에 의존한다.', B: '지정 단말과 신원을 확인하고 해당 앱에만 접근을 허용한다.', C: '원격 사용자용 서브넷을 만들고 관리 트래픽을 사후 검토한다.', D: '관리 시스템과 같은 게이트웨이를 쓰고 팀별 연결 시간을 정한다.' },
      ce: { A: 'Use a certificate-based VPN and rely on each internal service’s login.', B: 'Verify device and identity and grant access only to the required app.', C: 'Use a remote-user subnet and review management traffic afterwards.', D: 'Share the administrative gateway and assign scheduled sessions by team.' },
      a: 'B', r: '업무에 필요한 애플리케이션만 허용하고 관리 채널과 분리하면 원격 접속 범위를 제한할 수 있습니다.',
      w: { A: 'VPN 인증이 네트워크 수준의 불필요한 접근까지 줄여주지는 않습니다.', C: '사후 검토는 연결 시 자원 접근을 제한하지 않습니다.', D: '접속 시간 제한과 관리 채널 분리는 다른 통제입니다.' }
    },
    {
      i: 'D5.2-2027-01', t: 'D5.2', s: 'passkeys', sh: 'FIDO·WebAuthn·패스키',
      ty: '최선의선택', d: '상',
      qk: '관리자 로그인에 패스키를 도입했지만, 헬프데스크가 이메일 확인만으로 기존 인증기를 제거할 수 있습니다. 우선 보완할 통제는 무엇입니까?',
      qe: 'Admins sign in with passkeys, but the help desk can remove an existing authenticator based on email verification alone. What should be addressed first?',
      ck: { A: '관리자 세션의 유휴 시간 제한을 5분으로 줄인다.', B: '허용되는 관리자 PIN의 최소 길이를 높인다.', C: '패스키 로그인 기록의 보존 기간을 1년 이상으로 늘린다.', D: '관리자 복구에 독립 신원 확인과 승인을 요구한다.' },
      ce: { A: 'Shorten idle timeouts for admin sessions to five minutes.', B: 'Increase the minimum length of admin PINs.', C: 'Retain passkey login records for at least one year.', D: 'Require independent identity verification and approval for admin recovery.' },
      a: 'D', r: '복구 경로가 약하면 공격자가 기존 인증기를 우회하고 새 인증기를 등록할 수 있습니다.',
      w: { A: '기존 세션에는 영향을 주지만 복구 시 신원을 확인하지 않습니다.', B: '기존 인증기 쪽 통제이며 헬프데스크 절차와 별개입니다.', C: '감사에는 도움이 되지만 약한 복구 경로를 차단하지 않습니다.' }
    },
    {
      i: 'D5.6-2027-01', t: 'D5.6', s: 'authorization', sh: '신원의 생애주기와 인가 집행',
      ty: '시나리오', d: '중',
      qk: 'SSO를 통과한 직원이 다른 팀의 문서를 내려받습니다. 서비스가 빠뜨린 통제로 가장 직접적인 것은 무엇입니까?',
      qe: 'An employee signs in through SSO and downloads documents belonging to another team. Which service control is most directly missing?',
      ck: { A: '요청한 문서와 작업에 대한 인가 결정 및 집행', B: '신원 공급자에서의 추가 인증 요소 확인', C: '접속 위치를 기준으로 한 로그인 위험 판정', D: 'SSO 세션과 애플리케이션 세션의 만료 동기화' },
      ce: { A: 'Decide and enforce authorization for the requested object and action.', B: 'Verify an additional authentication factor at the identity provider.', C: 'Evaluate login risk based on connection location.', D: 'Synchronize expiration of SSO and application sessions.' },
      a: 'A', r: '인증은 누가 들어왔는지를 확인합니다. 서비스는 해당 사용자가 요청한 객체에 지정 작업을 수행할 권한이 있는지 별도로 검사해야 합니다.',
      w: { B: '추가 인증은 사용자 확인을 강화하지만 문서 접근 허용 여부를 결정하지 않습니다.', C: '로그인 위험과 객체별 업무 권한은 서로 다른 판단입니다.', D: '세션 만료를 맞춰도 허용되지 않은 문서 접근은 그대로입니다.' }
    },
    {
      i: 'D6.4-2027-01', t: 'D6.4', s: 'audit-output', sh: '테스트·감사 결과 보고',
      ty: '최선의선택', d: '상',
      qk: '감사 결과 접근 재검토 통제가 운영되지 않은 것으로 확인됐습니다. 경영진이 시정과 후속 검증을 결정하려면 보고서에 무엇을 포함해야 합니까?',
      qe: 'An audit finds that periodic access reviews were not performed. What should the report include to support a remediation and verification decision?',
      ck: { A: '영향받은 계정 목록과 현업 부서의 반론을 상세히 첨부한다.', B: '감사 기간의 증거 원본과 다음 감사 계획을 함께 제시한다.', C: '기준·증거·영향과 시정 담당자·기한·재검증 방법을 적는다.', D: '유사 통제를 운영하는 타 조직의 방법과 주요 차이를 정리한다.' },
      ce: { A: 'Attach a detailed affected-account list and management responses.', B: 'Provide source evidence for the audit period and the next audit plan.', C: 'State criteria, evidence, impact, owner, deadline, and retest method.', D: 'Summarize comparable organizations’ practices and their main differences.' },
      a: 'C', r: '발견사항은 기준·증거·영향을 보여주고, 누가 언제 시정하며 어떤 증거로 완료를 확인할지 이어져야 합니다.',
      w: { A: '보조 자료로는 유용하지만 기준, 영향과 완료 검증이 부족합니다.', B: '원본 증거 보존과 시정 책임·기한 지정은 별개입니다.', D: '업계 비교가 현재 통제 기준과 미이행 증거를 대체하지는 않습니다.' }
    },
    {
      i: 'D6.2-2027-01', t: 'D6.2', s: 'audit-output', sh: '공격 시뮬레이션',
      ty: '시나리오', d: '중',
      qk: '모의 훈련의 목적은 기존 경보와 대응 절차의 효과를 검증하는 것입니다. 성공 여부를 평가할 기준으로 가장 알맞은 것은 무엇입니까?',
      qe: 'An exercise aims to validate existing alerts and response procedures. Which success measure is most appropriate?',
      ck: { A: '평가 기간 동안 관찰한 전체 로그 건수', B: '기대 경보·대응 조치의 발생 여부와 시점', C: '이번에 새로 발견한 취약점들의 평균 심각도', D: '이전 분기와 비교한 훈련 참가 인원' },
      ce: { A: 'Total number of log entries observed during evaluation.', B: 'Whether and when the expected alerts and response actions occurred.', C: 'Average severity of newly identified vulnerabilities.', D: 'Exercise participation compared with the previous quarter.' },
      a: 'B', r: '기대했던 경보와 대응이 정한 시간 안에 실제로 일어났는지 확인해야 목표를 평가할 수 있습니다.',
      w: { A: '로그 건수만으로 탐지나 대응 여부를 알 수 없습니다.', C: '새 취약점의 심각도는 기존 대응 효과와 직접 연결되지 않습니다.', D: '참가 인원은 훈련 범위 지표입니다.' }
    },
    {
      i: 'D7.2-2027-01', t: 'D7.2', s: 'soar', sh: '탐지에서 대응까지',
      ty: '시나리오', d: '중',
      qk: 'SOC의 이벤트 상관분석은 잘 작동하지만 티켓 생성, 정보 보강, 격리 승인 요청이 팀마다 달라 지연됩니다. 무엇을 우선 적용해야 합니까?',
      qe: 'A SOC correlates events effectively, but inconsistent ticket creation, enrichment, and isolation approvals delay response. What should the SOC prioritize?',
      ck: { A: 'SIEM 보존 기간 연장과 로그 수집 범위 확대', B: 'UEBA 기준선을 재정의하고 탐지 규칙 조정', C: '단말 에이전트 정책과 경보 점수 재설정', D: '승인 단계를 포함한 SOAR 대응 흐름 표준화' },
      ce: { A: 'Increase SIEM retention and expand log coverage.', B: 'Redefine UEBA baselines and tune detection rules.', C: 'Reset endpoint agent policies and alert scores.', D: 'Standardize the SOAR playbook with approval steps.' },
      a: 'D', r: '핵심 병목은 탐지 이후의 처리 흐름입니다. 공통 플레이북으로 보강·티켓·승인을 연결합니다.',
      w: { A: '기록이 늘어도 팀별 처리 차이는 해소되지 않습니다.', B: '탐지 조정은 사건이 접수된 뒤의 업무를 표준화하지 않습니다.', C: '단말 정책만으로 여러 팀의 대응 흐름을 연결할 수 없습니다.' }
    },
    {
      i: 'D7.10-2027-01', t: 'D7.10', s: 'recovery-metrics', sh: '불변 백업과 복구 성과',
      ty: '최선의선택', d: '상',
      qk: '별도 계정에 불변·암호화 백업을 저장하고 있습니다. 업무가 정한 복구 목표를 달성할 수 있다는 가장 직접적인 증거는 무엇입니까?',
      qe: 'Immutable, encrypted backups are stored in a separate account. What provides the strongest evidence that recovery targets can be met?',
      ck: { A: '키 사용까지 포함한 복원 훈련으로 RTO·RPO 달성치를 잰다.', B: '백업 보존 규칙을 업무별 최소 보존 기간 요구사항과 비교한다.', C: '접근 검토를 통해 운영 계정의 백업 삭제 권한이 없음을 확인한다.', D: '월별 백업 작업의 성공률과 백업 저장소의 가용성을 분석한다.' },
      ce: { A: 'Run a restore exercise that includes key access and measure achieved RTO and RPO.', B: 'Compare backup retention rules with minimum retention by business function.', C: 'Review access to verify operations accounts cannot delete backups.', D: 'Analyze monthly backup job success and storage availability.' },
      a: 'A', r: '복원 훈련으로 RTO와 RPO를 검증합니다. 암호화된 사본이라면 장애 시 필요한 키를 사용할 수 있어야 합니다.',
      w: { B: '보존 요구와 복구 성능은 별도로 검증해야 합니다.', C: '삭제 방지는 복원의 성공이나 목표 시간의 증거가 아닙니다.', D: '백업 성공 로그만으로 실제 복원 결과를 입증할 수 없습니다.' }
    },
    {
      i: 'D8.1-2027-01', t: 'D8.1', s: 'ssdf', sh: 'SSDF·SBOM·Shift Left',
      ty: '시나리오', d: '중',
      qk: '널리 쓰이는 라이브러리의 취약점이 공개됐습니다. 어떤 출시 제품에 해당 버전이 포함됐는지 먼저 확인하려면 어떤 자료가 필요합니까?',
      qe: 'A vulnerability is disclosed in a widely used library. What should the team use first to determine which released products include the affected version?',
      ck: { A: '개발팀의 보안 성숙도 평가', B: '배포 환경의 방화벽 규칙 목록', C: '출시 버전과 연결된 SBOM', D: '출시 승인 회의의 변경 기록' },
      ce: { A: 'The development team’s security maturity assessment.', B: 'The production firewall rules list.', C: 'The SBOM linked to each released version.', D: 'The release approval meeting’s change record.' },
      a: 'C', r: 'SBOM을 출시 버전과 연결하면 어느 제품이 해당 구성요소 버전을 포함하는지 조사할 수 있습니다.',
      w: { A: '성숙도 평가는 구성요소 버전 목록이 아닙니다.', B: '네트워크 규칙은 출시물에 포함된 라이브러리를 보여주지 않습니다.', D: '변경 기록에 전체 직접·전이 의존성이 담긴다는 보장이 없습니다.' }
    },
    {
      i: 'D8.4-2027-01', t: 'D8.4', s: 'memory-safety', sh: '메모리 안전, 오픈소스 SCA, FaaS',
      ty: '최선의선택', d: '상',
      qk: '팀이 외부 오픈소스 패키지를 도입합니다. 직접 추가한 패키지가 함께 불러오는 의존성에 알려진 취약점이 있는지 확인하려면 어떤 검사를 먼저 적용합니까?',
      qe: 'A team adopts an open-source package. Which test should it apply first to check for known vulnerabilities in dependencies pulled in by the package?',
      ck: { A: '애플리케이션의 정적 소스 분석', B: '의존성 목록을 확인하는 SCA', C: '실행 중인 인터페이스의 DAST', D: '전체 시스템의 권한 구성 검토' },
      ce: { A: 'Static analysis of application source.', B: 'Software composition analysis of the dependency inventory.', C: 'Dynamic testing of the running interface.', D: 'Review of system-wide access configuration.' },
      a: 'B', r: 'SCA는 직접·전이 의존성과 버전을 확인해 알려진 취약점과 대조하는 데 맞습니다.',
      w: { A: '소스의 동작을 분석하는 검사와 의존성 버전을 대조하는 검사의 초점이 다릅니다.', C: '실행 테스트는 포함된 모든 라이브러리의 버전을 알려주지 않습니다.', D: '권한 구성은 라이브러리의 알려진 취약점 여부와 다른 검토입니다.' }
    }
  ]
};
