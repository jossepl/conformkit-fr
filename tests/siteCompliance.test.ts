import assert from 'node:assert/strict';
import test from 'node:test';
import { auditSiteCompliance } from '../src/engine/siteCompliance.ts';
import type { SiteAuditInput } from '../src/engine/types.ts';

function makeCompliantSite(): SiteAuditInput {
  return {
    siteName: 'Site Test',
    siteUrl: 'https://exemple.fr',
    entityType: 'micro_entrepreneur',
    sellsToConsumers: true,
    sellsDigitalContent: true,
    usesAnalyticsOrAdsCookies: false,
    hasContactForm: true,
    hasLegalNoticePage: true,
    hasPublisherIdentity: true,
    hasPublisherContact: true,
    hasHostDetails: true,
    hasSiretInLegalNotice: true,
    hasPrivacyPolicy: true,
    hasRgpdPurposesAndRetention: true,
    hasRgpdRightsAndContact: true,
    hasCookieBannerRefuseEasy: false,
    hasNoPriorTrackerLoading: false,
    hasCgv: true,
    hasWithdrawalNoticeOrWaiver: true,
    hasMediatorInfo: true,
    hasClearPricesAndTva: true,
    hasLegalDisclaimerIfTool: true,
  };
}

test('auditSiteCompliance marks cookie checks non-applicable when no trackers are used', () => {
  const res = auditSiteCompliance(makeCompliantSite());
  assert.equal(res.score, 100);
  assert.equal(res.status, 'conforme');
  assert.equal(res.failedCount, 0);
  assert.ok(res.markdownDraft.includes('Loi du 31/12/1971'));
  assert.ok(res.markdownDraft.includes('100 % local'));
});

test('auditSiteCompliance flags missing host, mediator and cookie consent when applicable', () => {
  const site = makeCompliantSite();
  site.usesAnalyticsOrAdsCookies = true;
  site.hasHostDetails = false;
  site.hasMediatorInfo = false;
  const res = auditSiteCompliance(site);
  assert.equal(res.status, 'non_conforme');
  assert.ok(res.failedCount >= 4);
  assert.ok(res.score < 80);
  const failedIds = res.items.filter((i) => i.applicable && !i.passed).map((i) => i.id);
  assert.ok(failedIds.includes('SITE-LCEN-004'));
  assert.ok(failedIds.includes('SITE-CNIL-001'));
  assert.ok(failedIds.includes('SITE-CGV-003'));
});
