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
    },
    {
      i: 'D1.4-2027-01', t: 'D1.4', s: 'governance', sh: 'HIPAA',
      ty: '시나리오', d: '중',
      qk: '미국 병원이 전자 보호 건강정보(ePHI)를 외부 클라우드 업체에 저장하려 합니다. HIPAA 관점에서 계약 전에 갖춰야 할 것은 무엇입니까?',
      qe: 'A U.S. hospital plans to store electronic protected health information (ePHI) with a cloud provider. From a HIPAA perspective, what must be in place before the contract?',
      ck: { A: '업체의 SOC 2 보고서를 받아 통제 수준을 확인해 둔다.', B: '저장 전 암호화로 업체를 HIPAA 적용 범위에서 아예 제외한다.', C: '업체가 ePHI 보호 의무를 지는 업무 협력자 계약을 맺는다.', D: '환자마다 클라우드 이전 동의서를 받아 따로 보관한다.' },
      ce: { A: 'Obtain the provider’s SOC 2 report to confirm its controls.', B: 'Encrypt before storage so the provider falls outside HIPAA.', C: 'Sign a business associate agreement that obliges the provider to protect ePHI.', D: 'Collect and keep each patient’s consent for the cloud transfer.' },
      a: 'C', r: 'ePHI를 생성·수신·보관·전송하는 외부 업체는 업무 협력자(business associate)입니다. 보호조치 의무를 업무 협력자 계약(BAA)으로 정해야 합니다.',
      w: { A: 'SOC 2는 통제 확인에 쓸 수 있지만 HIPAA가 요구하는 협력자의 보호 의무를 계약으로 정하지는 않습니다.', B: '복호화 키가 없어도 암호화된 ePHI를 보관하는 클라우드 업체는 업무 협력자로 취급됩니다.', D: '치료·지불·의료 운영을 위한 위탁 처리에 환자별 동의가 요구되지는 않습니다.' }
    },
    {
      i: 'D3.1-2027-01', t: 'D3.1', s: 'secure-design', sh: '2인 통제',
      ty: '최선의선택', d: '중',
      qk: '루트 CA 개인키로 서명하는 작업을 관리자 한 명이 단독으로 수행하지 못하게 하려 합니다. 가장 직접적인 통제는 무엇입니까?',
      qe: 'An organization wants to prevent any single administrator from performing a signing operation with the root CA private key alone. Which control is most direct?',
      ck: { A: '키 관리자를 분기마다 교대해 고정된 통제권을 줄인다.', B: '키 생성과 인증서 발급 업무를 서로 다른 두 팀에 나눈다.', C: '키 사용 기록을 보안팀이 다음 날 전부 검토하게 한다.', D: '서명할 때마다 권한자 두 명이 함께 참여해야 하게 한다.' },
      ce: { A: 'Rotate key administrators every quarter to limit entrenched control.', B: 'Split key generation and certificate issuance between teams.', C: 'Have the security team review all key-use records the next day.', D: 'Require two authorized people to take part in every signing operation.' },
      a: 'D', r: '2인 통제(Two-person Integrity)는 하나의 중요 행위 자체에 두 사람의 동시 참여를 요구하므로 단독 수행을 직접 막습니다.',
      w: { A: '직무 순환은 장기간의 고정된 통제권과 은폐를 줄이지만, 그 순간의 단독 수행을 막지는 못합니다.', B: '직무 분리는 과정을 여러 역할로 나눕니다. 서명이라는 한 행위의 단독 수행은 그대로 남을 수 있습니다.', C: '사후 검토는 탐지 통제이며 단독 수행을 예방하지 않습니다.' }
    },
    {
      i: 'D3.6-2027-02', t: 'D3.6', s: 'pqc', sh: '양자내성 암호',
      ty: '개념', d: '중',
      qk: 'TLS 연결의 키 설정 단계를 양자내성 방식으로 바꾸려 합니다. 이 용도에 맞는 NIST 표준은 무엇입니까?',
      qe: 'A team wants to make the key establishment step of TLS quantum-resistant. Which NIST standard fits this purpose?',
      ck: { A: 'ML-KEM (FIPS 203)', B: 'ML-DSA (FIPS 204)', C: 'SLH-DSA (FIPS 205)', D: 'QKD 장비 기반 키 분배' },
      ce: { A: 'ML-KEM (FIPS 203)', B: 'ML-DSA (FIPS 204)', C: 'SLH-DSA (FIPS 205)', D: 'Key distribution with QKD hardware' },
      a: 'A', r: 'ML-KEM은 키 캡슐화 메커니즘으로, 두 당사자가 공유 비밀을 설정하는 데 씁니다.',
      w: { B: 'ML-DSA는 격자 기반 전자서명 표준입니다.', C: 'SLH-DSA는 해시 기반 전자서명 표준입니다.', D: 'QKD는 전용 양자 통신 장비가 필요한 별도 접근이며 NIST 양자내성 암호 표준이 아닙니다.' }
    },
    {
      i: 'D5.4-2027-01', t: 'D5.4', s: 'authorization', sh: 'RAdAC',
      ty: '시나리오', d: '중',
      qk: '정상 로그인한 직원의 세션 도중 기기의 보안 상태가 나빠지고, 평소와 다른 위치에서 대량 다운로드가 시작됐습니다. 이런 변화를 반영해 접근 결정을 바꿀 수 있는 모델은 무엇입니까?',
      qe: 'During a legitimately authenticated session, the employee’s device posture degrades and a bulk download starts from an unusual location. Which model can change the access decision based on these changes?',
      ck: { A: '역할 기반 접근 통제(RBAC)', B: '규칙 기반 접근 통제(RuBAC)', C: '임의적 접근 통제(DAC)', D: '위험 적응 접근 통제(RAdAC)' },
      ce: { A: 'Role-based access control (RBAC)', B: 'Rule-based access control (RuBAC)', C: 'Discretionary access control (DAC)', D: 'Risk-adaptable access control (RAdAC)' },
      a: 'D', r: 'RAdAC는 기기 상태·위치·행동 같은 변하는 위험 정보를 종합해 추가 인증, 접근 축소, 차단을 결정할 수 있습니다.',
      w: { A: 'RBAC는 역할에 부여된 권한을 따르므로 세션 중 위험 변화를 반영하지 않습니다.', B: 'RuBAC는 미리 정한 규칙을 적용합니다. 여러 위험 신호를 종합해 판단을 바꾸는 데 초점이 있지 않습니다.', C: 'DAC는 객체 소유자가 권한을 정하는 모델입니다.' }
    },
    {
      i: 'D6.4-2027-02', t: 'D6.4', s: 'audit-output', sh: '책임 있는 공개',
      ty: '최선의선택', d: '상',
      qk: '승인된 침투 테스트 중 외부 상용 제품에서 알려지지 않은 취약점을 발견했습니다. 가장 적절한 처리는 무엇입니까?',
      qe: 'During an authorized penetration test, the team finds an unknown vulnerability in a third-party commercial product. What is the most appropriate handling?',
      ck: { A: '다른 고객도 대비하도록 보안 커뮤니티에 바로 공개한다.', B: '승인된 절차로 제조사에 최소 증거와 함께 비공개 통지한다.', C: '고객 보고서에서는 빼고 내부 완화 조치만 따로 적용한다.', D: '심각도를 입증할 공격 코드를 완성한 뒤 공개 여부를 정한다.' },
      ce: { A: 'Publish it to the security community right away so others can prepare.', B: 'Notify the vendor privately with minimal evidence through the approved process.', C: 'Leave it out of the client report and apply internal mitigations only.', D: 'Build a working exploit to prove severity, then decide on disclosure.' },
      a: 'B', r: '책임 있는 공개는 고객과 합의한 절차에 따라 제조사에 먼저 비공개로 알리고, 수정과 공개 시점을 조율하는 것입니다.',
      w: { A: '패치 전에 공개하면 공격자에게 먼저 정보를 주게 됩니다.', C: '발견사항을 보고서에서 빼면 고객이 위험을 판단할 수 없습니다.', D: '테스트 범위를 넘는 공격 코드 제작은 승인 범위와 위험을 키웁니다.' }
    },
    {
      i: 'D7.7-2027-01', t: 'D7.7', s: 'soar', sh: 'EDR·XDR',
      ty: '개념', d: '하',
      qk: '엔드포인트 경보, 이메일 보안 게이트웨이, 클라우드 신원 로그의 신호를 연결해 하나의 공격 흐름으로 탐지하고 대응하려 합니다. 가장 맞는 범주는 무엇입니까?',
      qe: 'A team wants to correlate endpoint alerts, email gateway signals, and cloud identity logs into one attack story for detection and response. Which category fits best?',
      ck: { A: 'EDR', B: 'XDR', C: 'WAF', D: 'DLP' },
      ce: { A: 'EDR', B: 'XDR', C: 'WAF', D: 'DLP' },
      a: 'B', r: 'XDR은 엔드포인트를 넘어 이메일·네트워크·클라우드·신원 등 여러 정보원의 신호를 묶어 탐지와 대응을 수행합니다.',
      w: { A: 'EDR은 엔드포인트 하나의 영역에서 탐지와 대응을 수행합니다.', C: 'WAF는 웹 애플리케이션으로 향하는 요청을 걸러냅니다.', D: 'DLP는 민감정보의 이동과 반출을 식별·제한합니다.' }
    },
    {
      i: 'D7.11-2027-01', t: 'D7.11', s: 'recovery-metrics', sh: 'MTTR·MTBF',
      ty: '개념', d: '하',
      qk: 'DR 지표 보고서에서 장애와 장애 사이의 평균 정상 가동 시간은 늘고, 장애를 해결하는 데 걸리는 평균 시간은 줄었습니다. 이 변화를 지표로 옳게 나타낸 것은 무엇입니까?',
      qe: 'A DR metrics report shows a longer average time between failures and a shorter average time to resolve failures. Which statement correctly expresses this?',
      ck: { A: 'MTBF는 증가하고 MTTR은 감소했다.', B: 'MTTR은 증가하고 MTBF는 감소했다.', C: 'RPO는 증가하고 RTO는 감소했다.', D: 'MTD는 증가하고 WRT는 감소했다.' },
      ce: { A: 'MTBF increased and MTTR decreased.', B: 'MTTR increased and MTBF decreased.', C: 'RPO increased and RTO decreased.', D: 'MTD increased and WRT decreased.' },
      a: 'A', r: 'MTBF(Mean Time Between Failures)는 장애 사이의 평균 시간, 2027 개요의 MTTR(Mean Time to Resolve)은 장애 해결까지의 평균 시간입니다.',
      w: { B: '두 지표의 방향을 반대로 적었습니다.', C: 'RPO와 RTO는 실제 성과가 아니라 업무가 정한 복구 목표입니다.', D: 'MTD와 WRT는 BIA에서 정하는 허용 중단 시간과 업무 복구 시간입니다.' }
    },
    {
      i: 'D8.1-2027-02', t: 'D8.1', s: 'ssdf', sh: 'Shift Left',
      ty: '시나리오', d: '중',
      qk: '출시 직전 침투 테스트에서 설계 결함이 반복해서 발견돼 출시가 늦어집니다. Shift Left 원칙에 따른 개선은 무엇입니까?',
      qe: 'Pre-release penetration tests keep finding design flaws and delaying releases. Which improvement follows the shift-left principle?',
      ck: { A: '출시 전 침투 테스트의 횟수와 범위를 늘려 운영한다.', B: '출시 뒤 버그 바운티 보상을 높여 외부 신고를 늘린다.', C: '요구사항·설계 단계부터 위협 모델링과 보안 검토를 한다.', D: '운영 환경의 WAF 규칙을 강화해 공격 요청을 걸러낸다.' },
      ce: { A: 'Increase the number and scope of pre-release penetration tests.', B: 'Raise bug bounty rewards after release to increase reports.', C: 'Start threat modeling and security review in requirements and design.', D: 'Strengthen production WAF rules to filter attack requests.' },
      a: 'C', r: 'Shift Left는 보안 활동을 개발 초기로 옮기는 접근입니다. 설계 결함은 설계 단계에서 찾을 때 고치는 비용이 가장 적습니다.',
      w: { A: '늦은 단계의 테스트를 늘려도 결함이 늦게 발견되는 구조는 그대로입니다.', B: '출시 뒤 발견은 오히려 오른쪽(후반)으로 미루는 것입니다.', D: '운영 단계의 보완 통제이며 설계 결함 자체를 줄이지 않습니다.' }
    },
    {
      i: 'D8.2-2027-01', t: 'D8.2', s: 'memory-safety', sh: '메모리 안전 언어',
      ty: '최선의선택', d: '상',
      qk: 'C로 작성한 파서에서 버퍼 오버플로가 반복됩니다. 새 모듈을 메모리 안전 언어로 작성하더라도 별도로 검증해야 하는 것은 무엇입니까?',
      qe: 'A parser written in C has repeated buffer overflows. If a new module is written in a memory-safe language, what must still be verified separately?',
      ck: { A: '배열 경계를 넘어서는 메모리 쓰기', B: '이미 해제된 메모리를 다시 사용하는 결함', C: '접근 인가 누락과 업무 논리의 결함', D: '같은 메모리 영역을 두 번 해제하는 결함' },
      ce: { A: 'Writes beyond array bounds.', B: 'Use-after-free defects.', C: 'Missing authorization checks and business logic flaws.', D: 'Double-free defects.' },
      a: 'C', r: '메모리 안전 언어는 경계·수명 관련 결함을 줄이지만, 인가 검사나 업무 논리의 결함은 언어가 막아 주지 않습니다.',
      w: { A: '경계 검사는 메모리 안전 언어가 줄여 주는 대표적인 결함입니다.', B: '해제 후 사용은 메모리 수명 관리로 줄어드는 결함입니다.', D: '이중 해제도 메모리 안전 언어가 줄여 주는 결함입니다.' }
    },
    {
      i: 'D8.4-2027-02', t: 'D8.4', s: 'memory-safety', sh: 'FaaS 책임 분담',
      ty: '시나리오', d: '중',
      qk: '결제 알림을 처리하는 함수를 FaaS로 운영합니다. 고객 조직이 책임져야 하는 것은 무엇입니까?',
      qe: 'A payment notification handler runs on a FaaS platform. Which responsibility belongs to the customer organization?',
      ck: { A: '함수가 실행되는 호스트 운영체제의 보안 패치', B: '함수 간 격리를 위한 가상화 계층의 관리', C: '플랫폼이 위치한 데이터센터의 물리 보안', D: '함수별 최소권한 역할과 이벤트 입력 검증' },
      ce: { A: 'Patching the host operating system that runs the function.', B: 'Managing the virtualization layer that isolates functions.', C: 'Physical security of the platform’s data centers.', D: 'Least-privilege roles per function and validation of event input.' },
      a: 'D', r: 'FaaS에서 고객은 함수 코드, 의존성, 실행 권한, 입력 처리와 로그를 책임집니다.',
      w: { A: '호스트 운영체제는 FaaS 제공자가 관리합니다.', B: '실행 격리 계층은 제공자의 책임입니다.', C: '데이터센터 물리 보안은 제공자의 책임입니다.' }
    },
    {
      i: 'D1.8-2027-01', t: 'D1.8', s: 'sla', sh: '협력사 계약과 SLA',
      ty: '시나리오', d: '중',
      qk: '외부 IT 유지보수 업체와 계약을 갱신합니다. 업체 직원은 고객 시스템에 원격으로 접속합니다. 보안 관점에서 SLA에 우선 넣어야 할 조항은 무엇입니까?',
      qe: 'An IT maintenance contract is being renewed, and the vendor’s staff access systems remotely. Which clause should the SLA prioritize from a security perspective?',
      ck: { A: '사고 통지·계정 회수 기한과 감사 권한을 측정 가능하게 정한다.', B: '투입할 업체 직원의 수와 근무 시간대를 월별로 구체적으로 정한다.', C: '장애 발생 시 받을 보상 금액을 높여 운영 위험을 업체에 넘긴다.', D: '업체의 정보보호 정책 문서 사본을 받아 계약서 부록으로 첨부한다.' },
      ce: { A: 'Define measurable incident notification deadlines, account revocation times, and audit rights.', B: 'Specify the number of vendor staff and their working hours each month.', C: 'Raise outage compensation to transfer operational risk to the vendor.', D: 'Attach a copy of the vendor’s security policy as a contract annex.' },
      a: 'A', r: 'SLA는 측정 가능한 수준을 정하고 이행을 검토하는 계약 수단입니다. 원격 접속 업체에는 통지 기한, 접근 회수, 감사 권한이 핵심입니다.',
      w: { B: '인력 운용 조건이며 보안 요구를 측정하지 않습니다.', C: '보상은 손실 일부를 메울 뿐 위험 책임 자체를 넘기지 못합니다.', D: '정책 문서는 실제 이행 수준과 기한을 정하지 않습니다.' }
    },
    {
      i: 'D1.8-2027-02', t: 'D1.8', s: 'sla', sh: '협력사 계약과 SLA',
      ty: '최선의선택', d: '상',
      qk: 'SLA에는 사고 통지 기한을 24시간으로 정했지만, 처리 위탁 업체가 고객 정보 유출을 발생 5일 뒤에야 알렸습니다. 조직이 가장 먼저 인식해야 할 것은 무엇입니까?',
      qe: 'The SLA sets a 24-hour incident notification deadline, but a processor reported a customer data breach five days after it occurred. What should the organization recognize first?',
      ck: { A: '업체가 위약금을 내면 사고에 대한 책임도 업체로 넘어간다.', B: '업체가 통지를 늦췄으므로 대외 통지 의무도 업체가 진다.', C: '조직의 통지 의무를 이행하고 계약 위반은 따로 다룬다.', D: '계약 갱신 시점까지 업체에 대한 판단을 미뤄 둔다.' },
      ce: { A: 'If the vendor pays the penalty, accountability for the breach moves to the vendor.', B: 'Because the vendor delayed, the vendor bears the external notification duty.', C: 'Meet the organization’s own notification duties and handle the breach of contract separately.', D: 'Defer judgment about the vendor until contract renewal.' },
      a: 'C', r: 'SLA 위반은 계약 문제이고, 규제기관과 정보주체에 대한 책임은 데이터를 맡긴 조직에 남습니다.',
      w: { A: '위약금은 계약상 구제 수단일 뿐 책임을 이전하지 않습니다.', B: '업체의 지연이 조직의 법적 통지 의무를 면제하지 않습니다.', D: '이미 확인된 위반은 즉시 대응과 재평가가 필요합니다.' }
    },
    {
      i: 'D3.1-2027-02', t: 'D3.1', s: 'pets', sh: '프라이버시 강화 기술',
      ty: '시나리오', d: '중',
      qk: '여러 병원이 환자 원본 데이터를 한곳에 모으지 않고 공동 진단 모델을 학습하려 합니다. 가장 알맞은 기술은 무엇입니까?',
      qe: 'Several hospitals want to train a shared diagnostic model without pooling raw patient data in one place. Which technology fits best?',
      ck: { A: '환자 식별자를 토큰으로 바꾸는 토큰화', B: '원본은 병원에 두고 학습하는 연합 학습', C: '화면에 표시되는 값을 가리는 데이터 마스킹', D: '공개 통계에 잡음을 더하는 차분 프라이버시' },
      ce: { A: 'Tokenization that replaces patient identifiers with tokens.', B: 'Federated learning that trains locally and shares only model updates.', C: 'Data masking that hides displayed values.', D: 'Differential privacy that adds noise to published statistics.' },
      a: 'B', r: '연합 학습은 원본 데이터를 각 기관에 두고 모델 갱신값만 모아 공동 모델을 만듭니다.',
      w: { A: '토큰화는 식별자를 감추지만 원본 데이터는 여전히 한곳으로 모아야 합니다.', C: '마스킹은 표시 단계의 노출을 줄일 뿐 데이터 집중은 그대로입니다.', D: '차분 프라이버시는 결과 공개 시 개인 추론을 막는 기술로, 원본 집중 문제와는 다릅니다.' }
    },
    {
      i: 'D3.1-2027-03', t: 'D3.1', s: 'pets', sh: '프라이버시 강화 기술',
      ty: '개념', d: '중',
      qk: '클라우드 업체가 암호화된 급여 데이터를 복호화하지 않은 채로 부서별 합계를 계산하게 하려 합니다. 어떤 기술이 필요합니까?',
      qe: 'An organization wants a cloud provider to compute department totals on encrypted payroll data without decrypting it. Which technology is required?',
      ck: { A: '차분 프라이버시', B: '가명처리', C: '연합 학습', D: '동형 암호' },
      ce: { A: 'Differential privacy', B: 'Pseudonymization', C: 'Federated learning', D: 'Homomorphic encryption' },
      a: 'D', r: '동형 암호는 암호문 상태에서 연산하고, 결과를 복호화하면 평문으로 계산한 값과 같아집니다.',
      w: { A: '차분 프라이버시는 결과에 잡음을 더할 뿐 암호문 연산을 제공하지 않습니다.', B: '가명처리는 식별자를 바꾸지만 급여 값은 평문으로 남습니다.', C: '연합 학습은 분산 학습 방식이며 암호문 연산 기술이 아닙니다.' }
    },
    {
      i: 'D3.5-2027-01', t: 'D3.5', s: 'quantum', sh: '양자 컴퓨팅 위험',
      ty: '시나리오', d: '상',
      qk: '공격자가 지금 조직의 암호화된 통신을 대량으로 수집하고 있다는 정보가 있습니다. 양자내성 방식으로 가장 먼저 전환할 대상은 무엇입니까?',
      qe: 'Intelligence indicates adversaries are collecting large volumes of the organization’s encrypted traffic now. What should move to quantum-resistant protection first?',
      ck: { A: '몇 분마다 새로 발급되는 웹 세션 쿠키의 서명', B: '누구나 볼 수 있는 공개 웹사이트의 콘텐츠 전송', C: '수십 년간 기밀이어야 하는 설계 자료의 키 교환', D: '내일 아침 공시될 분기 실적 자료의 사내 전송' },
      ce: { A: 'Signatures on web session cookies reissued every few minutes.', B: 'Delivery of content on the public website.', C: 'Key exchange protecting design data that must stay secret for decades.', D: 'Internal transfer of quarterly results to be published tomorrow morning.' },
      a: 'C', r: '“지금 수집하고 나중에 해독” 위협에서는 기밀 유지 기간이 양자 컴퓨터 등장 시점보다 긴 데이터가 가장 위험합니다.',
      w: { A: '수명이 몇 분인 값은 나중에 해독돼도 가치가 거의 없습니다.', B: '공개 콘텐츠는 기밀성이 요구되지 않습니다.', D: '곧 공개될 정보는 기밀 유지 기간이 매우 짧습니다.' }
    },
    {
      i: 'D3.5-2027-02', t: 'D3.5', s: 'quantum', sh: '양자 컴퓨팅 위험',
      ty: '개념', d: '중',
      qk: '대규모 양자 컴퓨터가 등장했을 때 가장 직접적으로 위협받는 대상과 대응을 옳게 짝지은 것은 무엇입니까?',
      qe: 'Which pairing correctly matches what a large-scale quantum computer most directly threatens with the appropriate response?',
      ck: { A: 'AES-256이 완전히 깨지므로 RSA 암호화로 바꾼다.', B: 'RSA·ECC 키 교환과 서명을 양자내성으로 바꾼다.', C: 'SHA-256이 깨지므로 출력이 더 짧은 해시로 바꾼다.', D: '모든 TLS 연결을 끊고 전용선 통신만 허용한다.' },
      ce: { A: 'AES-256 is fully broken, so switch to RSA encryption.', B: 'Replace RSA/ECC key exchange and signatures with quantum-resistant schemes.', C: 'SHA-256 is broken, so switch to a shorter hash.', D: 'Drop all TLS connections and allow only leased-line traffic.' },
      a: 'B', r: '쇼어 알고리즘은 RSA·디피-헬먼·타원곡선의 수학적 기반을 깨므로 공개키 기반 키 교환과 서명을 바꿔야 합니다.',
      w: { A: '그로버 알고리즘은 대칭키의 실효 강도를 낮출 뿐이며 AES-256은 충분한 여유가 있습니다. RSA는 오히려 취약합니다.', C: '해시는 출력을 길게 유지하는 쪽이 대응이며, 짧게 바꾸면 더 약해집니다.', D: '전용선도 도청될 수 있고 암호화 필요성은 그대로입니다.' }
    },
    {
      i: 'D3.7-2027-02', t: 'D3.7', s: 'aitm', sh: 'Adversary-in-the-Middle',
      ty: '시나리오', d: '상',
      qk: '직원들이 OTP와 푸시 승인 MFA를 쓰는데도 피싱 링크로 로그인한 뒤 계정이 탈취됐습니다. 공격자는 로그인 직후 직원의 세션 쿠키로 접속했습니다. 가장 효과적인 통제는 무엇입니까?',
      qe: 'Employees use OTP and push MFA, yet accounts were taken over after they signed in through phishing links. Attackers reused session cookies right after login. Which control is most effective?',
      ck: { A: 'OTP의 자릿수를 늘리고 유효 시간을 줄인다.', B: '비밀번호 변경 주기를 30일로 줄여 엄격히 운영한다.', C: '푸시 승인 화면에 번호 일치 입력을 추가해 둔다.', D: '서비스 출처에 묶인 FIDO2 패스키를 도입한다.' },
      ce: { A: 'Use longer OTPs with shorter validity.', B: 'Shorten the password change interval to 30 days.', C: 'Add number matching to push approvals.', D: 'Adopt FIDO2 passkeys bound to the service origin.' },
      a: 'D', r: 'AitM 프록시는 OTP와 푸시 승인을 실시간으로 중계합니다. 출처(origin)에 묶인 패스키는 가짜 도메인에서 서명하지 않으므로 중계가 통하지 않습니다.',
      w: { A: '공격자가 실시간으로 중계하므로 OTP가 길어도 그대로 사용됩니다.', B: '공격자는 로그인 과정에서 세션을 가로채므로 변경 주기와 무관합니다.', C: '번호 일치는 푸시 폭탄(MFA fatigue)에는 효과적이지만 사용자가 직접 승인하는 AitM 중계는 막지 못합니다.' }
    },
    {
      i: 'D3.7-2027-03', t: 'D3.7', s: 'aitm', sh: 'Adversary-in-the-Middle',
      ty: '개념', d: '하',
      qk: '2027 개요가 Adversary-in-the-Middle(MITM)로 부르는 공격을 가장 잘 설명한 것은 무엇입니까?',
      qe: 'Which best describes the attack the 2027 outline calls Adversary-in-the-Middle (MITM)?',
      ck: { A: '두 당사자 사이에서 통신을 중계하며 엿보거나 바꾼다.', B: '이전에 가로챈 인증 메시지를 나중에 다시 전송한다.', C: '탈취한 비밀번호 해시를 그대로 인증에 사용한다.', D: '전력 소모나 처리 시간을 측정해 키 정보를 추론한다.' },
      ce: { A: 'Relays communication between two parties to observe or alter it.', B: 'Resends a previously captured authentication message later.', C: 'Uses a stolen password hash directly for authentication.', D: 'Infers keys by measuring power use or processing time.' },
      a: 'A', r: 'AitM은 공격자가 두 당사자 사이에 끼어 실시간으로 통신을 중계·관찰·변조하는 공격입니다. 2024 개요의 Man-in-the-Middle과 같은 공격입니다.',
      w: { B: '재전송(replay) 공격입니다.', C: '해시 전달(pass the hash) 공격입니다.', D: '부채널(side-channel) 공격입니다.' }
    }
  ]
};
