import { ClickableModelType } from "@dashboard/components/ModelType/ModelType";
import { Box, Skeleton } from "@saleor/macaw-ui-next";

interface PageDetailsHeaderPage {
  title: string;
  pageType?: {
    id?: string;
    name?: string;
  } | null;
}

interface PageDetailsTitleProps {
  page?: PageDetailsHeaderPage | null;
  loading?: boolean;
}

export const PageDetailsTitle = ({ page, loading }: PageDetailsTitleProps) => {
  const isHeaderLoading = loading && !page;

  if (isHeaderLoading) {
    return (
      <Box display="flex" alignItems="center" gap={3}>
        <Skeleton __width="12em" data-test-id="page-details-title-skeleton" />
        <Skeleton __width="6rem" data-test-id="page-details-model-type-skeleton" />
      </Box>
    );
  }

  if (!page) {
    return null;
  }

  return (
    <Box display="flex" alignItems="center" gap={3}>
      <Box
        minWidth={0}
        overflow="hidden"
        textOverflow="ellipsis"
        whiteSpace="nowrap"
        title={page.title}
      >
        {page.title}
      </Box>
      {page.pageType?.name && (
        <ClickableModelType
          modelType={{
            id: page.pageType.id,
            name: page.pageType.name,
          }}
          size={3}
        />
      )}
    </Box>
  );
};
