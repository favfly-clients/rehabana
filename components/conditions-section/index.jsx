import CardGrid from "@/components/conditions/card-grid";

const SYMPTOMS_VARIATION = "symptoms";

/**
 * Condition cards the editor picks by hand in Prismic. Each link resolves to
 * its card through `context.conditionCards`, built from the same tree as the
 * condition pages. A link to an unplaceable or unpublished page drops out.
 * The `symptoms` variation adds a View All button whose link the editor sets.
 *
 * @param {{
 *   slice: { variation?: string; primary: { subheading?: string; heading?: object[]; description?: object[]; items?: { condition?: { id?: string } }[]; button_link?: { url?: string } } };
 *   context?: { conditionCards?: Record<string, object>; conditionsViewAllHref?: string };
 * }} props - `conditionsViewAllHref` is set only by pages that want a View All button (the home page).
 */
export const ConditionsSection = ({ slice, context }) => {
  const { primary, variation } = slice;
  const cards = (primary?.items ?? [])
    .map(({ condition }) => context?.conditionCards?.[condition?.id])
    .filter(Boolean);

  return (
    <CardGrid
      primary={primary}
      items={cards}
      viewAllHref={context?.conditionsViewAllHref}
      viewAllLink={variation === SYMPTOMS_VARIATION ? primary?.button_link : undefined}
    />
  );
};
