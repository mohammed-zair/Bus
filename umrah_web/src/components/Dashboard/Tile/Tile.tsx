import { Link } from "react-router-dom";
import { type Page, type Row } from "@/types/models";
import { useText } from "@/hooks/useText";
import { useData } from "@/hooks/useData";
import { url } from "@/api/records";
import { nav } from "@/routes/navigation";
import "./Tile.css";
export function Tile({
  index,
  pending = false,
}: {
  index: number;
  pending?: boolean;
}) {
  const [k, a, e, Icon] = nav[index],
    t = useText(),
    q = useData<Page<Row>>(
      url(k),
      pending
        ? { status: "pending" }
        : k === "agents"
          ? { status: "approved" }
          : k === "employees"
            ? { is_active: "true" }
            : {},
    );
  return (
    <Link to={"/" + k + (pending ? "/membership-requests" : "")}>
      <section className="glass-panel">
        <header>
          <Icon />
          <b>{q.data?.count ?? (q.isError ? "—" : "…")}</b>
        </header>
        {pending
          ? t("طلبات الانضمام", "Pending requests")
          : k === "employees"
            ? t("الموظفون النشطون", "Active employees")
            : t(a, e)}
      </section>
    </Link>
  );
}
