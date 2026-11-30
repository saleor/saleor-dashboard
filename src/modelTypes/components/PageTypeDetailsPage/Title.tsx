import { iconSize } from "@dashboard/components/icons";
import { getModelTypeIcon } from "@dashboard/components/ModelTypeIcon/getModelTypeIcon";
import { ModelTypeIcon } from "@dashboard/components/ModelTypeIcon/ModelTypeIcon";
import { Box, Skeleton } from "@saleor/macaw-ui-next";

interface PageTypeDetailsHeaderPageType {
  name: string;
  metadata?: Array<{ key: string; value: string }> | null;
}

interface PageTypeDetailsTitleProps {
  pageType?: PageTypeDetailsHeaderPageType | null;
  loading?: boolean;
}

export const PageTypeDetailsTitle = ({ pageType, loading }: PageTypeDetailsTitleProps) => {
  const isHeaderLoading = loading && !pageType;

  if (isHeaderLoading) {
    return (
      <Box display="flex" alignItems="center" gap={3}>
        <Skeleton __width="12em" data-test-id="page-type-details-title-skeleton" />
      </Box>
    );
  }

  if (!pageType) {
    return null;
  }

  return (
    <Box display="flex" alignItems="center" gap={3}>
      <ModelTypeIcon icon={getModelTypeIcon(pageType.metadata)} size={iconSize.medium} />
      <Box
        minWidth={0}
        overflow="hidden"
        textOverflow="ellipsis"
        whiteSpace="nowrap"
        title={pageType.name}
      >
        {pageType.name}
      </Box>
    </Box>
  );
};
