import { Button } from "@/components/Shared/Button/Button";
import Table from "@/components/Shared/Table/Table";
import { Link } from "react-router-dom";
import { type Page, type Row } from "@/types/models";
import { useText } from "@/hooks/useText";
import { useData } from "@/hooks/useData";
import { url } from "@/api/records";
import "./Summary.css";
export function Summary({ kind }: { kind: "agents" | "contracts" }) {
  const t = useText(),
    agents = kind === "agents",
    expiry = useData<Page<Row>>(
      url("contracts"),
      { expiring: "true" },
      !agents,
    ),
    q = useData<Page<Row>>(url(kind), agents ? { status: "pending" } : {});
  return (
    <section className="dashboard-summary glass-panel">
      <header>
        <h2>
          {agents
            ? t("طلبات الانضمام", "Membership requests")
            : t("العقود", "Contracts")}
        </h2>
        <Link to={agents ? "/agents/membership-requests" : "/contracts"}>
          {t("عرض الكل", "View all")}
        </Link>
      </header>
      {!agents && expiry.data && (
        <Link to="/contracts?expiring=true">
          {t("تنتهي خلال 30 يوماً", "Expiring within 30 days")} ·{" "}
          {expiry.data.count}{" "}
          {expiry.data.results.slice(0, 3).map((r) => (
            <div key={r.id}>
              {String(r.title)} · {String(r.end_date)}
            </div>
          ))}
        </Link>
      )}
      {q.data ? (
        <Table rows={q.data.results.slice(0, 3)} kind={kind} />
      ) : q.isError ? (
        <Button onClick={() => q.refetch()}>
          {t("إعادة المحاولة", "Retry")}
        </Button>
      ) : (
        "…"
      )}
    </section>
  );
}
