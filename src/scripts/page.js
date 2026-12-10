// 첫 화면 예시 업종 고르기, 점검 순서 연출, 점검 탭, AI 비용 계산
(function(){
  "use strict";
  /* audience tabs — hero example switches by profession */
  var AUD = {
    labor:{topic:"부당해고, 무엇을 확인해야 할까요?",
      short:"실직 기간 중 꼭 알아야 할 3가지",
      blog:"[근로기준법] 부당해고 구제신청, 기한과 절차를 한눈에",
      blogSub:"노무·법률 정보 · 3분 읽기",
      tags:["#부당해고","#구제신청","#근로기준법"],
      c1:"근로기준법 제23조 등", c2:"사건번호 실재 확인"},
    law:{topic:"전세보증금 반환, 무엇을 확인해야 할까요?",
      short:"계약 종료 후 꼭 알아야 할 3가지",
      blog:"[주택임대차보호법] 보증금 반환, 내용증명부터 절차를 한눈에",
      blogSub:"노무·법률 정보 · 3분 읽기",
      tags:["#전세보증금","#내용증명","#주택임대차보호법"],
      c1:"주택임대차보호법 등", c2:"사건번호 실재 확인"}
  };
  var tabs = document.querySelectorAll("[data-aud]");
  function setAud(key){
    var d = AUD[key]; if(!d) return;
    document.getElementById("m-topic").textContent = d.topic;
    document.getElementById("m-short").textContent = d.short;
    document.getElementById("m-blog").textContent = d.blog;
    document.getElementById("m-blog-sub").textContent = d.blogSub;
    document.getElementById("c1").textContent = d.c1;
    document.getElementById("c2").textContent = d.c2;
    var tagBox = document.getElementById("m-topic-sub");
    tagBox.innerHTML = "";
    d.tags.forEach(function(t){
      var s = document.createElement("span"); s.textContent = t; tagBox.appendChild(s);
    });
    tabs.forEach(function(t){ t.setAttribute("aria-selected", t.dataset.aud===key ? "true":"false"); });
    runChecks();
  }
  tabs.forEach(function(t){ t.addEventListener("click", function(){ setAud(t.dataset.aud); }); });

  /* check sequence */
  var checks = document.querySelectorAll("#checks .check");
  var publish = document.getElementById("publish");
  var timers = [];
  function runChecks(){
    timers.forEach(clearTimeout); timers = [];
    checks.forEach(function(c){ c.classList.remove("on"); });
    publish.classList.remove("on");
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    checks.forEach(function(c,i){
      timers.push(setTimeout(function(){ c.classList.add("on"); }, reduced ? 0 : 450*(i+1)));
    });
    timers.push(setTimeout(function(){ publish.classList.add("on"); }, reduced ? 0 : 450*4));
  }
  document.getElementById("replay").addEventListener("click", runChecks);
  runChecks();

  /* verify tabs */
  var V = [
    {t:"법령 점검",
     d:"시행 중인 조문인지, 글에 적힌 기간·금액·비율이 원문에 실제로 있는지를 국가법령정보센터의 조문 원문과 한 줄씩 대조합니다.",
     bad:"원문에 없는 금액이나, 이미 개정된 조문을 근거로 쓴 경우",
     good:"근거 조항이 글에 함께 표시된 상태로 발행됩니다."},
    {t:"판례 점검",
     d:"글에 인용된 사건번호가 실제 존재하는 판례인지 확인합니다. AI가 지어낸 그럴듯한 사건번호가 그대로 나가는 일을 막는 점검입니다.",
     bad:"확인되지 않는 사건번호가 인용된 경우 — 해당 판례는 싣지 않습니다",
     good:"실재가 확인된 판례만 인용된 상태로 발행됩니다."},
    {t:"기존 포스팅 점검",
     d:"검색 상위 글과 조문·숫자를 견주고, 전에 올린 내 글과 내용이 겹치는지 봅니다. 같은 주제의 반복 발행으로 계정 신뢰가 떨어지는 것을 막습니다.",
     bad:"내 기존 글과 핵심 내용이 겹치는 경우",
     good:"새로운 각도의 글로 확인된 상태로 발행됩니다."}
  ];
  var vtabs = document.querySelectorAll("[data-v]");
  vtabs.forEach(function(t){
    t.addEventListener("click", function(){
      var d = V[+t.dataset.v];
      document.getElementById("v-title").textContent = d.t;
      document.getElementById("v-desc").textContent = d.d;
      document.getElementById("v-bad").textContent = d.bad;
      document.getElementById("v-good").textContent = d.good;
      vtabs.forEach(function(x){ x.setAttribute("aria-selected", x===t ? "true":"false"); });
    });
  });

  /* price calculator */
  var posts = document.getElementById("posts");
  function calc(){
    var n = +posts.value;
    document.getElementById("posts-out").textContent = n + "편";
    document.getElementById("cost-out").textContent = (n*350).toLocaleString("ko-KR") + "원";
  }
  posts.addEventListener("input", calc); calc();

})();
