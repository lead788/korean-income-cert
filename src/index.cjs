'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestIncomeByPayer: { path: "/rest/req_income_by_payer", method: "POST" },
	getIncomeByPayer: { path: "/rest/get_income_by_payer", method: "POST" },
};

/** 소득 내역 조회 요청 */
function requestIncomeByPayer(input, options) {
	return request(OPS.requestIncomeByPayer, input, options);
}

/** 소득 내역 결과 조회 */
function getIncomeByPayer(input, options) {
	return request(OPS.getIncomeByPayer, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForIncomeByPayer(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getIncomeByPayer({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestIncomeByPayer: bind(requestIncomeByPayer),
		getIncomeByPayer: bind(getIncomeByPayer),
		waitForIncomeByPayer: function (id, options) { return waitForIncomeByPayer(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestIncomeByPayer;
module.exports.default = requestIncomeByPayer;
Object.assign(module.exports, { requestIncomeByPayer, getIncomeByPayer, waitForIncomeByPayer, createClient, ApickError });
