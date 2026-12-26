import { TechLogo } from "@/components/tech-logo";
import { experiences } from "@/data/experience";
import type { SkillUsage } from "@/lib/skill-usage";

/**
 * Skills tiered by evidence rather than listed flat: the core stack as a grid
 * of technology against employer, then what shipped in one or two roles, then
 * the rest named plainly as familiarity.
 */
export function SkillsExplorer({ usage }: { usage: SkillUsage[] }) {
  const core = usage
    .filter((item) => item.roleCount >= 3)
    .sort(
      (a, b) => b.roleCount - a.roleCount || (a.since ?? 0) - (b.since ?? 0),
    );
  const shipped = usage
    .filter((item) => item.roleCount > 0 && item.roleCount < 3)
    .sort((a, b) => b.roleCount - a.roleCount);
  const toolbox = usage.filter((item) => item.roleCount === 0);

  // Oldest first, so a filled row reads left to right as continued use.
  const companies = experiences.map((item) => item.company).reverse();
  const short = (name: string) => (name.startsWith("University") ? "UMKC" : name);

  return (
    <>
      <section className="shell pb-16">
        <h2 className="title-section" data-lines>Core stack</h2>
        <p className="measure mt-3 text-muted">
          Used in three or more roles. A filled cell means the technology was part of the work there.
        </p>
        <table className="mt-8 w-full table-fixed border-collapse text-left">
          <thead className="small text-muted max-md:sr-only">
            <tr>
              <th scope="col" className="w-[36%] pb-3 font-normal">Technology</th>
              {companies.map((name) => (
                <th key={name} scope="col" className="pb-3 font-normal">{short(name)}</th>
              ))}
              <th scope="col" className="w-[18%] pb-3 text-right font-normal">Use</th>
            </tr>
          </thead>
          <tbody>
            {core.map((item) => {
              const used = new Set(item.companies.map((company) => company.name));
              return (
                <tr
                  key={item.skill.name}
                  className="border-t border-line max-md:grid max-md:grid-cols-5 max-md:gap-x-1 max-md:gap-y-2 max-md:py-4"
                >
                  <th scope="row" className="font-semibold max-md:col-span-3 md:py-3">
                    <span className="flex items-center gap-3">
                      {item.skill.icon ? (
                        <TechLogo icon={item.skill.icon} name={item.skill.name} size={22} />
                      ) : (
                        <span className="w-[22px] shrink-0" />
                      )}
                      {item.skill.name}
                    </span>
                  </th>
                  {companies.map((name) => (
                    <td key={name} className="max-md:order-last md:pr-1">
                      <span
                        data-grow
                        className={`block h-2 rounded-sm md:h-7 ${used.has(name) ? "bg-accent" : "bg-surface"}`}
                      />
                      <span className="mt-1 block text-[0.8125rem] leading-tight text-muted md:hidden" aria-hidden="true">
                        {used.has(name) ? short(name) : ""}
                      </span>
                      <span className="sr-only">{used.has(name) ? "Used" : "Not used"}</span>
                    </td>
                  ))}
                  <td className="small text-right text-muted max-md:col-span-2">
                    {item.roleCount} roles{item.since ? `, since ${item.since}` : ""}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {shipped.length ? (
        <section className="border-t border-line"><div className="shell py-16">
          <h2 className="title-section" data-lines>Also shipped</h2>
          <p className="measure mt-3 text-muted">Used in production, in one or two roles.</p>
          <ul className="mt-8 grid gap-x-10 border-b border-line sm:grid-cols-2 lg:grid-cols-3">
            {shipped.map((item) => (
              <li key={item.skill.name} className="flex items-center gap-3 border-t border-line py-3.5">
                {item.skill.icon ? (
                  <TechLogo icon={item.skill.icon} name={item.skill.name} size={22} />
                ) : (
                  <span className="w-[22px] shrink-0" />
                )}
                <div>
                  <p className="font-semibold leading-snug">{item.skill.name}</p>
                  <p className="small text-muted">
                    {item.companies.map((company) => short(company.name)).join(", ")}
                    {item.since ? `, since ${item.since}` : ""}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div></section>
      ) : null}

      {toolbox.length ? (
        <section className="border-t border-line"><div className="shell py-16">
          <h2 className="title-section" data-lines>Familiar with</h2>
          <p className="measure mt-3 text-muted">
            Used where it fits, but not part of a listed role.
          </p>
          <p className="mt-6 max-w-[78ch] text-lg leading-loose">
            {toolbox.map((item) => item.skill.name).join(", ")}
          </p>
        </div></section>
      ) : null}
    </>
  );
}
