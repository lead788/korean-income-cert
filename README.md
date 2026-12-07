# korean-income-cert — 소득 내역 조회 (Korean income by payer lookup)

[![npm](https://img.shields.io/npm/v/korean-income-cert.svg)](https://www.npmjs.com/package/korean-income-cert) [![license](https://img.shields.io/npm/l/korean-income-cert.svg)](LICENSE)

**본인 승인 후 일용·간이·용역 소득 내역을 조회하는 Node.js 라이브러리.** Look up Korean daily, simplified and service income records after phone approval.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

## 30초 시작

```bash
npm install korean-income-cert
```

```js
const { requestIncomeByPayer } = require('korean-income-cert');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await requestIncomeByPayer({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
console.log(result.data);
```

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-income-cert)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await requestIncomeByPayer({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' }, { test: true });
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `requestIncomeByPayer()` | 소득 내역 조회 요청 | 20P |
| `getIncomeByPayer()` | 소득 내역 결과 조회 | 개발가이드 참고 |
| `waitForIncomeByPayer(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `requestIncomeByPayer(input, options?)` — 소득 내역 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `income_years` | integer | 선택 | 조회 연수(1~3, 기본 1) |
| `business_type` | string | 선택 | corporate 또는 personal |
| `auth_type` | string | 선택 | certificate 또는 simple |
| `certificate_id` | string | 선택 | 등록한 인증서 식별자 |

### `getIncomeByPayer(input, options?)` — 소득 내역 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 승인 후 결과 받기 — `waitForIncomeByPayer`

```js
const { requestIncomeByPayer, waitForIncomeByPayer } = require('korean-income-cert');
const accepted = await requestIncomeByPayer({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForIncomeByPayer(accepted.data.transactionId);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 자주 묻는 질문

**어떻게 동작하나요?**

접수 함수로 인증 요청을 보내면 사용자가 휴대폰에서 승인합니다. 승인과 결과 준비가 끝날 때까지 wait 함수가 기다린 뒤 결과를 돌려줍니다. 승인 유효시간은 5분입니다.

**접수만 하면 요금이 나가나요?**

접수에는 20P 의 인증 요청 요금이 있고, 결과 단가는 결과가 처음 제공될 때 1회 차감됩니다. 같은 결과의 재조회는 무료입니다.

**실패하면 어떻게 되나요?**

본인의 휴대폰 승인이 있어야 조회됩니다. 승인 거부·만료·실패 응답은 결과 요금이 차감되지 않습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-tax-cert | [npm](https://www.npmjs.com/package/korean-tax-cert) | [GitHub](https://github.com/lead788/korean-tax-cert) |
| korean-employment-cert | [npm](https://www.npmjs.com/package/korean-employment-cert) | [GitHub](https://github.com/lead788/korean-employment-cert) |

## 링크

- [개발가이드](https://apick.app/dev_guide/data_income_by_payer?utm_source=github&utm_medium=lib&utm_campaign=korean-income-cert)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-income-cert)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
