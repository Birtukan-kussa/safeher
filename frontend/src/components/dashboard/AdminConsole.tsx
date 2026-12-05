"use client";

import { useCallback, useEffect, useState } from "react";
import { DemoMetricsGrid } from "@/components/dashboard/DemoMetricsGrid";
import {
  assignUserRole,
  fetchAdminModerationQueue,
  fetchAdminOverview,
  fetchAdminPartnerInquiries,
  fetchApiHealth,
  fetchApiReadiness,
  fetchHomepageBanners,
  fetchModerationReports,
  fetchNotificationsFeed,
  fetchRoles,
  fetchSupportServices,
  fetchUsers,
  logoutAdmin,
  markAllNotificationsAsRead,
  moderateCommunityPost,
  updatePartnerInquiryStatus,
  updateUserStatus,
  verifyDirectoryEntry,
} from "@/lib/api-client";
import { useLanguage } from "@/lib/i18n";
import type {
  AdminOverview,
  AdminSession,
  ApiHealthStatus,
  ApiReadinessStatus,
  BackendRole,
  BackendUserProfile,
  CommunityPost,
  HomepageBannerDto,
  ModerationStatus,
  PartnerInquiryRecord,
  PartnerInquiryStatus,
  SupportServiceEntry,
} from "@/lib/types";

interface AdminConsoleProps {
  session: AdminSession;
}

const INQUIRY_STAGE_LABELS: Record<PartnerInquiryStatus, string> = {
  NEW: "New",
  CONTACTED: "Contacted",
  ACTIVE_PARTNER: "Active partner",
};

export function AdminConsole({ session }: AdminConsoleProps) {
  const { language, t } = useLanguage();
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [inquiries, setInquiries] = useState<PartnerInquiryRecord[]>([]);
  const [services, setServices] = useState<SupportServiceEntry[]>([]);
  const [users, setUsers] = useState<BackendUserProfile[]>([]);
  const [roles, setRoles] = useState<BackendRole[]>([]);
  const [banners, setBanners] = useState<HomepageBannerDto[]>([]);
  const [health, setHealth] = useState<ApiHealthStatus | null>(null);
  const [readiness, setReadiness] = useState<ApiReadinessStatus | null>(null);
  const [notifications, setNotifications] = useState<
    Array<{ id: string; title: string; body: string; read: boolean; createdAt: string }>
  >([]);
  const [reports, setReports] = useState<
    Array<{ id: string; targetId: string; reason: string; status: string }>
  >([]);
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadAll = useCallback(async () => {
    const [
      ovRes,
      postRes,
      inqRes,
      svcRes,
      userRes,
      roleRes,
      bannerRes,
      healthRes,
      readyRes,
      notifRes,
      reportRes,
    ] = await Promise.all([
      fetchAdminOverview(),
      fetchAdminModerationQueue(),
      fetchAdminPartnerInquiries(),
      fetchSupportServices(),
      fetchUsers(),
      fetchRoles(),
      fetchHomepageBanners(language),
      fetchApiHealth(),
      fetchApiReadiness(),
      fetchNotificationsFeed(),
      fetchModerationReports(),
    ]);
    setOverview(ovRes.data);
    setPosts(postRes.data);
    setInquiries(inqRes.data);
    setServices(svcRes.data);
    setUsers(userRes.data);
    setRoles(roleRes.data);
    setBanners(bannerRes.data);
    setHealth(healthRes.data);
    setReadiness(readyRes.data);
    setNotifications(notifRes);
    setReports(reportRes);
  }, [language]);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetchAdminOverview(),
      fetchAdminModerationQueue(),
      fetchAdminPartnerInquiries(),
      fetchSupportServices(),
      fetchUsers(),
      fetchRoles(),
      fetchHomepageBanners(language),
      fetchApiHealth(),
      fetchApiReadiness(),
      fetchNotificationsFeed(),
      fetchModerationReports(),
    ]).then(
      ([
        ovRes,
        postRes,
        inqRes,
        svcRes,
        userRes,
        roleRes,
        bannerRes,
        healthRes,
        readyRes,
        notifRes,
        reportRes,
      ]) => {
        if (cancelled) {
          return;
        }
        setOverview(ovRes.data);
        setPosts(postRes.data);
        setInquiries(inqRes.data);
        setServices(svcRes.data);
        setUsers(userRes.data);
        setRoles(roleRes.data);
        setBanners(bannerRes.data);
        setHealth(healthRes.data);
        setReadiness(readyRes.data);
        setNotifications(notifRes);
        setReports(reportRes);
      }
    );
    return () => {
      cancelled = true;
    };
  }, [language]);

  const handleModerate = async (postId: string, status: ModerationStatus) => {
    setBusyId(postId);
    try {
      await moderateCommunityPost(postId, status);
      await loadAll();
    } finally {
      setBusyId(null);
    }
  };

  const handleInquiryStage = async (
    id: string,
    status: PartnerInquiryStatus
  ) => {
    setBusyId(id);
    try {
      await updatePartnerInquiryStatus(id, status);
      await loadAll();
    } finally {
      setBusyId(null);
    }
  };

  const handleVerifyService = async (id: string) => {
    setBusyId(id);
    try {
      await verifyDirectoryEntry(id);
      await loadAll();
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleUserStatus = async (user: BackendUserProfile) => {
    const nextStatus = user.status === "active" ? "suspended" : "active";
    setBusyId(`user-${user.id}`);
    try {
      await updateUserStatus(user.id, nextStatus);
      await loadAll();
    } finally {
      setBusyId(null);
    }
  };

  const handleAssignRole = async (userId: number, roleId: number) => {
    setBusyId(`role-${userId}`);
    try {
      await assignUserRole(userId, roleId);
      await loadAll();
    } finally {
      setBusyId(null);
    }
  };

  const pendingPosts = posts.filter((p) => p.status === "PENDING_REVIEW");
  const reviewedPosts = posts.filter((p) => p.status !== "PENDING_REVIEW");

  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-4 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-[var(--sh-lavender-bg)] px-3 py-0.5 font-semibold text-[var(--sh-lavender-text)]">
              {session.user.roleLabel}
            </span>
            {health ? (
              <span
                className={`rounded-full px-3 py-0.5 font-semibold ${
                  health.status === "ok"
                    ? "bg-[var(--sh-sage-bg)] text-[var(--sh-sage-text)]"
                    : "bg-[var(--sh-blush-bg)] text-[var(--sh-blush-text)]"
                }`}
              >
                API: {health.status} · DB:{" "}
                {readiness?.database?.connected ? "connected" : "offline fallback"}
              </span>
            ) : null}
          </div>
          <h1 className="text-2xl font-bold text-[var(--sh-heading)] sm:text-3xl">
            {t.pages.adminTitle}
          </h1>
          <p className="text-sm text-[var(--sh-body)]">
            {t.adminAuth.signedInAs}:{" "}
            <span className="font-semibold text-[var(--sh-heading)]">
              {session.user.name}
            </span>{" "}
            ({session.user.email}) · {t.pages.adminSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void logoutAdmin()}
          className="shrink-0 rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--sh-heading)] transition-colors hover:bg-[var(--sh-blush-bg)] hover:text-[var(--sh-blush-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sh-primary)]"
        >
          {t.adminAuth.signOutButton}
        </button>
      </header>

      <DemoMetricsGrid overview={overview} />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-4 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[var(--sh-heading)]">
                {t.adminAuth.moderationTitle}
              </h2>
              <span className="rounded-full bg-[var(--sh-blush-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--sh-blush-text)]">
                {pendingPosts.length} pending
              </span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--sh-body)]">
              {t.adminAuth.moderationSubtitle}
            </p>
          </div>

          <div className="space-y-3">
            {pendingPosts.length === 0 ? (
              <p className="rounded-xl border border-[var(--sh-border)] bg-[var(--sh-sage-bg)] p-4 text-xs font-medium text-[var(--sh-sage-text)]">
                All caught up — there are no pending community reflections right now.
              </p>
            ) : (
              pendingPosts.map((post) => (
                <article
                  key={post.id}
                  className="space-y-3 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[var(--sh-heading)]">
                      {post.promptId} · {post.language.toUpperCase()}
                    </span>
                    <span className="rounded-full bg-[var(--sh-blush-bg)] px-2.5 py-0.5 font-semibold text-[var(--sh-blush-text)]">
                      Pending review
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[var(--sh-heading)]">
                    {post.body}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={busyId === post.id}
                      onClick={() => void handleModerate(post.id, "APPROVED")}
                      className="rounded-full bg-[var(--sh-primary)] px-4 py-1.5 text-xs font-semibold text-[var(--sh-button-text)] hover:bg-[var(--sh-primary-hover)] disabled:opacity-50"
                    >
                      {t.adminAuth.approveButton}
                    </button>
                    <button
                      type="button"
                      disabled={busyId === post.id}
                      onClick={() => void handleModerate(post.id, "REJECTED")}
                      className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-card)] px-4 py-1.5 text-xs font-semibold text-[var(--sh-heading)] hover:bg-[var(--sh-blush-bg)] hover:text-[var(--sh-blush-text)] disabled:opacity-50"
                    >
                      {t.adminAuth.rejectButton}
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>

          {reviewedPosts.length > 0 ? (
            <details className="pt-2">
              <summary className="cursor-pointer text-xs font-semibold text-[var(--sh-primary)]">
                Recently reviewed ({reviewedPosts.length})
              </summary>
              <div className="mt-2.5 space-y-2">
                {reviewedPosts.slice(0, 5).map((post) => (
                  <div
                    key={post.id}
                    className="flex items-start justify-between gap-3 rounded-xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] p-3 text-xs"
                  >
                    <p className="text-[var(--sh-body)]">{post.body}</p>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.5 font-semibold ${
                        post.status === "APPROVED"
                          ? "bg-[var(--sh-sage-bg)] text-[var(--sh-sage-text)]"
                          : "bg-[var(--sh-blush-bg)] text-[var(--sh-blush-text)]"
                      }`}
                    >
                      {post.status === "APPROVED" ? "Approved" : "Declined"}
                    </span>
                  </div>
                ))}
              </div>
            </details>
          ) : null}
        </section>

        <section className="space-y-4 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-[var(--sh-heading)]">
              {t.adminAuth.partnerPipelineTitle}
            </h2>
            <p className="text-xs leading-relaxed text-[var(--sh-body)]">
              {t.adminAuth.partnerPipelineSubtitle}
            </p>
          </div>

          <div className="space-y-3">
            {inquiries.map((inq) => (
              <article
                key={inq.id}
                className="space-y-2.5 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-[var(--sh-heading)]">
                      {inq.organisationName}
                    </h3>
                    <p className="text-xs capitalize text-[var(--sh-body)]">
                      {inq.organisationType} · {inq.contactEmail}
                    </p>
                  </div>
                  <span className="rounded-full bg-[var(--sh-lavender-bg)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--sh-lavender-text)]">
                    {INQUIRY_STAGE_LABELS[inq.status]}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--sh-heading)]">
                  {inq.message}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(
                    ["NEW", "CONTACTED", "ACTIVE_PARTNER"] as PartnerInquiryStatus[]
                  ).map((stage) => (
                    <button
                      key={stage}
                      type="button"
                      disabled={busyId === inq.id}
                      onClick={() => void handleInquiryStage(inq.id, stage)}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                        inq.status === stage
                          ? "bg-[var(--sh-primary)] text-[var(--sh-button-text)]"
                          : "border border-[var(--sh-border)] bg-[var(--sh-card)] text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)]"
                      }`}
                    >
                      {INQUIRY_STAGE_LABELS[stage]}
                    </button>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* Staff Users & Roles Management */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-4 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-[var(--sh-heading)]">
              Staff Accounts &amp; Roles
            </h2>
            <p className="text-xs text-[var(--sh-body)]">
              Manage staff status and role assignments.
            </p>
          </div>

          <div className="space-y-3">
            {users.map((user) => (
              <div
                key={user.id}
                className="space-y-2.5 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[var(--sh-heading)]">
                      {user.displayName}
                    </p>
                    <p className="text-xs text-[var(--sh-body)]">
                      {user.email ?? user.phone ?? `User #${user.id}`}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      user.status === "active"
                        ? "bg-[var(--sh-sage-bg)] text-[var(--sh-sage-text)]"
                        : "bg-[var(--sh-blush-bg)] text-[var(--sh-blush-text)]"
                    }`}
                  >
                    {user.status}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {roles.map((r) => {
                      const hasRole = (user.roles ?? []).some(
                        (ur) => ur.id === r.id
                      );
                      return (
                        <button
                          key={r.id}
                          type="button"
                          disabled={busyId === `role-${user.id}`}
                          onClick={() => void handleAssignRole(user.id, r.id)}
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                            hasRole
                              ? "bg-[var(--sh-lavender-bg)] text-[var(--sh-lavender-text)]"
                              : "border border-[var(--sh-border)] bg-[var(--sh-card)] text-[var(--sh-body)]"
                          }`}
                        >
                          {r.name}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    disabled={busyId === `user-${user.id}`}
                    onClick={() => void handleToggleUserStatus(user)}
                    className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-card)] px-3 py-1 text-xs font-semibold text-[var(--sh-heading)] hover:bg-[var(--sh-secondary-bg)]"
                  >
                    {user.status === "active" ? "Suspend" : "Activate"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-[var(--sh-heading)]">
                Support Directory &amp; Banners
              </h2>
              <p className="text-xs text-[var(--sh-body)]">
                Verified service sources and active homepage banner state.
              </p>
            </div>
            <span className="rounded-full bg-[var(--sh-blue-bg)] px-3 py-0.5 text-xs font-semibold text-[var(--sh-blue-text)]">
              {banners.length} banner(s)
            </span>
          </div>

          <div className="space-y-3">
            {services.map((svc) => (
              <div
                key={svc.id}
                className="flex flex-col justify-between gap-2.5 rounded-2xl border border-[var(--sh-border)] bg-[var(--sh-card-muted)] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold capitalize text-[var(--sh-heading)]">
                    {svc.region} · {svc.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-semibold ${
                      svc.verificationStatus === "VERIFIED"
                        ? "bg-[var(--sh-sage-bg)] text-[var(--sh-sage-text)]"
                        : "bg-[var(--sh-blue-bg)] text-[var(--sh-blue-text)]"
                    }`}
                  >
                    {svc.verificationStatus === "VERIFIED"
                      ? "Verified"
                      : "Pending confirmation"}
                  </span>
                </div>
                <p className="text-sm font-bold text-[var(--sh-heading)]">
                  {svc.name}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--sh-body)]">
                  <span>Last checked: {svc.lastVerifiedAt}</span>
                  <button
                    type="button"
                    disabled={busyId === svc.id}
                    onClick={() => void handleVerifyService(svc.id)}
                    className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-card)] px-3 py-1 font-semibold text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)]"
                  >
                    Mark verified today
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Staff Notifications & Community Reports */}
      <div className="grid gap-6 lg:grid-cols-2">
        <section className="space-y-3 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[var(--sh-heading)]">
              Staff Notifications ({notifications.filter((n) => !n.read).length} unread)
            </h2>
            <button
              type="button"
              onClick={async () => {
                await markAllNotificationsAsRead();
                await loadAll();
              }}
              className="rounded-full border border-[var(--sh-border)] bg-[var(--sh-secondary-bg)] px-3 py-1 text-xs font-semibold text-[var(--sh-heading)] hover:bg-[var(--sh-lavender-bg)]"
            >
              Mark all read
            </button>
          </div>
          <div className="space-y-2.5">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`rounded-xl border border-[var(--sh-border)] p-3 text-xs ${
                  n.read
                    ? "bg-[var(--sh-card-muted)] text-[var(--sh-body)]"
                    : "bg-[var(--sh-lavender-bg)] text-[var(--sh-lavender-text)]"
                }`}
              >
                <p className="font-bold">{n.title}</p>
                <p className="mt-0.5">{n.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3 rounded-[24px] border border-[var(--sh-border)] bg-[var(--sh-card)] p-5 shadow-xs sm:p-6">
          <h2 className="text-lg font-bold text-[var(--sh-heading)]">
            Community Safety Reports ({reports.length})
          </h2>
          {reports.length === 0 ? (
            <p className="rounded-xl border border-[var(--sh-border)] bg-[var(--sh-sage-bg)] p-4 text-xs font-medium text-[var(--sh-sage-text)]">
              No active flagged post reports right now.
            </p>
          ) : (
            <div className="space-y-2.5">
              {reports.map((rep) => (
                <div
                  key={rep.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--sh-border)] bg-[var(--sh-blush-bg)] p-3 text-xs text-[var(--sh-blush-text)]"
                >
                  <div>
                    <p className="font-bold">Target: {rep.targetId}</p>
                    <p>{rep.reason}</p>
                  </div>
                  <span className="rounded-full bg-white/70 px-2.5 py-0.5 font-semibold dark:bg-black/20">
                    {rep.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
