import { Button } from "@/components/Shared/Button/Button";
import { Field } from "@/components/Shared/Field/Field";
import { Tile } from "@/components/Dashboard/Tile/Tile";
import { Summary } from "@/components/Dashboard/Summary/Summary";
import Table from "@/components/Shared/Table/Table";
import { useState } from "react";
import { Link } from "react-router-dom";
import { type Page, type Row } from "@/types/models";
import { useSession } from "@/context/Session";
import { useText } from "@/hooks/useText";
import { useData } from "@/hooks/useData";
import { url } from "@/api/records";
import "./Dashboard.css";
export default function Dashboard({
  admin,
  className,
}: {
  admin: boolean;
  className: string;
}) {
  const { user } = useSession();
  const t = useText(),
    [search, submit] = useState(""),
    q = useData<Page<Row>>(
      url("travel-requests"),
      admin ? {} : { status: "submitted", search },
    );
  return (
    <div className={className}>
      <div className="hero">
        <p>
          {new Date().toLocaleDateString(document.documentElement.lang, {
            dateStyle: "full",
            timeZone: "Asia/Damascus",
          })}
        </p>
        <h1>
          {t("أهلاً بك، ", "Welcome, ")}
          {user?.full_name}
        </h1>
        <div>{user?.company_relationship?.company?.name}</div>
      </div>
      <div className="gridcards">
        {(admin ? [1, 2, 6, 5, 4] : [1, 2, 3, 4]).map((i) => (
          <Tile key={i} index={i} />
        ))}
        {admin && <Tile index={5} pending />}
      </div>
      <section className="stack glass-panel">
        <header>
          <h2>{t("أحدث طلبات العمرة", "Recent requests")}</h2>
          <div className="action-group">
            {admin && (
              <>
                <Link className="btn secondary" to="/employees/new">
                  {t("إضافة موظف", "Add employee")}
                </Link>
                <Link className="btn primary" to="/contracts/new">
                  {t("إضافة عقد", "Add contract")}
                </Link>
              </>
            )}
            <Link to="/travel-requests">
              {t("عرض الطلبات", "View requests")}
            </Link>
          </div>
        </header>
        {!admin && (
          <form
            className="dashboard__search"
            onSubmit={(e) => {
              e.preventDefault();
              submit(
                String(
                  new FormData(e.currentTarget).get("number") || "",
                ).trim(),
              );
            }}
          >
            <Field
              name="number"
              type="search"
              label={t("رقم الطلب", "Request number")}
            />
            <Button>{t("بحث", "Search")}</Button>
            <Link to="/customers">{t("البحث عن معتمر", "Find traveler")}</Link>
          </form>
        )}
        {q.data ? (
          <Table rows={q.data.results.slice(0, 5)} kind="travel-requests" />
        ) : (
          <button onClick={() => q.refetch()}>
            {q.isError ? t("إعادة المحاولة", "Retry") : "…"}
          </button>
        )}
      </section>
      {admin && (
        <>
          <Summary kind="agents" />
          <Summary kind="contracts" />
        </>
      )}
    </div>
  );
}
