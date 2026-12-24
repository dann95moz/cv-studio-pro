import React from 'react';
import { Box, ButtonBase, Typography, useTheme, alpha } from '@mui/material';
import FormatPaintRoundedIcon from '@mui/icons-material/FormatPaintRounded';
import DifferenceRoundedIcon from '@mui/icons-material/DifferenceRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import { useTranslation } from 'react-i18next';
import { PreviewSidePanelType, StepPreviewNavRailProps } from '../../../types';

export type { PreviewSidePanelType, StepPreviewNavRailProps };

export const StepPreviewNavRail: React.FC<StepPreviewNavRailProps> = ({
  activeSidePanel,
  onToggleSidePanel,
}) => {
  const { t } = useTranslation(['preview', 'common']);
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const designActive = activeSidePanel === 'design' || activeSidePanel === 'templates';

  return (
    <Box
      component="nav"
      aria-label={t('preview:toolbar.toolsMenuTitle', 'Document Tools')}
      className="no-print preview-side-rail"
      sx={{
        width: { xs: '100%', md: 76 },
        height: { xs: 'auto', md: '100%' },
        borderRight: { xs: 'none', md: `1px solid ${theme.palette.divider}` },
        borderTop: { xs: `1px solid ${theme.palette.divider}`, md: 'none' },
        bgcolor: 'background.paper',
        display: 'flex',
        flexDirection: { xs: 'row', md: 'column' },
        alignItems: 'center',
        justifyContent: { xs: 'space-around', md: 'flex-start' },
        py: { xs: 0.75, md: 2 },
        px: { xs: 0.5, md: 0.5 },
        gap: { xs: 0.5, md: 1.5 },
        flexShrink: 0,
        zIndex: 20,
        order: { xs: 2, md: 0 },
      }}
    >
      {/* Design & Templates Rail Button */}
      <ButtonBase
        data-rail-panel="design"
        aria-pressed={designActive}
        onClick={() => onToggleSidePanel('design')}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          borderRadius: 2,
          flex: { xs: 1, md: 'none' },
          width: { xs: 'auto', md: '100%' },
          py: 0.5,
          px: 0.25,
          gap: 0.25,
          color: designActive ? 'primary.main' : 'text.secondary',
          transition: 'all 0.15s ease',
          '&:hover': { color: 'text.primary' },
        }}
      >
        <Box
          sx={{
            width: { xs: 36, md: 44 },
            height: { xs: 36, md: 44 },
            borderRadius: { xs: 1.5, md: 2 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: designActive ? alpha(theme.palette.primary.main, isDark ? 0.2 : 0.1) : 'transparent',
            color: designActive ? 'primary.main' : 'inherit',
            transition: 'all 0.15s ease',
          }}
        >
          <FormatPaintRoundedIcon sx={{ fontSize: { xs: 20, md: 22 } }} />
        </Box>
        <Typography
          variant="caption"
          sx={{
            fontSize: '0.72rem',
            fontWeight: designActive ? 700 : 500,
            textAlign: 'center',
            lineHeight: 1.15,
            px: 0.25,
          }}
        >
          {t('preview:navRail.design', 'Diseño')}
        </Typography>
      </ButtonBase>

      {/* LinkedIn Tailoring Rail Button */}
      <ButtonBase
        data-rail-panel="linkedin"
        aria-pressed={activeSidePanel === 'linkedin'}
        onClick={() => onToggleSidePanel('linkedin')}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          borderRadius: 2,
          flex: { xs: 1, md: 'none' },
          width: { xs: 'auto', md: '100%' },
          py: 0.5,
          px: 0.25,
          gap: 0.25,
          color: activeSidePanel === 'linkedin' ? 'primary.main' : 'text.secondary',
          transition: 'all 0.15s ease',
          '&:hover': { color: 'text.primary' },
        }}
      >
        <Box
          sx={{
            width: { xs: 36, md: 44 },
            height: { xs: 36, md: 44 },
            borderRadius: { xs: 1.5, md: 2 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: activeSidePanel === 'linkedin'
              ? alpha(theme.palette.primary.main, isDark ? 0.25 : 0.12)
              : 'transparent',
            color: activeSidePanel === 'linkedin' ? 'primary.main' : 'inherit',
            transition: 'all 0.15s ease',
            fontWeight: 900,
            fontSize: { xs: '0.9rem', md: '1rem' },
          }}
        >
          in
        </Box>

        <Typography
          variant="caption"
          sx={{
            fontSize: '0.72rem',
            fontWeight: activeSidePanel === 'linkedin' ? 700 : 500,
            textAlign: 'center',
            lineHeight: 1.15,
            px: 0.25,
          }}
        >
          {t('preview:navRail.linkedin', 'LinkedIn')}
        </Typography>
      </ButtonBase>

      {/* Compare Versions Diff Rail Button */}
      <ButtonBase
        data-rail-panel="compare"
        aria-pressed={activeSidePanel === 'compare'}
        onClick={() => onToggleSidePanel('compare')}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          borderRadius: 2,
          flex: { xs: 1, md: 'none' },
          width: { xs: 'auto', md: '100%' },
          py: 0.5,
          px: 0.25,
          gap: 0.25,
          color: activeSidePanel === 'compare' ? 'secondary.main' : 'text.secondary',
          transition: 'all 0.15s ease',
          '&:hover': { color: 'text.primary' },
        }}
      >
        <Box
          sx={{
            width: { xs: 36, md: 44 },
            height: { xs: 36, md: 44 },
            borderRadius: { xs: 1.5, md: 2 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: activeSidePanel === 'compare'
              ? alpha(theme.palette.secondary.main, isDark ? 0.25 : 0.12)
              : 'transparent',
            color: activeSidePanel === 'compare' ? 'secondary.main' : 'inherit',
            transition: 'all 0.15s ease',
          }}
        >
          <DifferenceRoundedIcon sx={{ fontSize: { xs: 20, md: 22 } }} />
        </Box>
        <Typography
          variant="caption"
          sx={{
            fontSize: '0.72rem',
            fontWeight: activeSidePanel === 'compare' ? 700 : 500,
            textAlign: 'center',
            lineHeight: 1.15,
            px: 0.25,
          }}
        >
          {t('preview:navRail.compare', 'Compare')}
        </Typography>
      </ButtonBase>

      {/* Visibility Settings Rail Button */}
      <ButtonBase
        data-rail-panel="visibility"
        aria-pressed={activeSidePanel === 'visibility'}
        onClick={() => onToggleSidePanel('visibility')}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          borderRadius: 2,
          flex: { xs: 1, md: 'none' },
          width: { xs: 'auto', md: '100%' },
          py: 0.5,
          px: 0.25,
          gap: 0.25,
          color: activeSidePanel === 'visibility' ? 'primary.main' : 'text.secondary',
          transition: 'all 0.15s ease',
          '&:hover': { color: 'text.primary' },
        }}
      >
        <Box
          sx={{
            width: { xs: 36, md: 44 },
            height: { xs: 36, md: 44 },
            borderRadius: { xs: 1.5, md: 2 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: activeSidePanel === 'visibility'
              ? alpha(theme.palette.primary.main, isDark ? 0.25 : 0.12)
              : 'transparent',
            color: activeSidePanel === 'visibility' ? 'primary.main' : 'inherit',
            transition: 'all 0.15s ease',
          }}
        >
          <VisibilityRoundedIcon sx={{ fontSize: { xs: 20, md: 22 } }} />
        </Box>
        <Typography
          variant="caption"
          sx={{
            fontSize: '0.72rem',
            fontWeight: activeSidePanel === 'visibility' ? 700 : 500,
            textAlign: 'center',
            lineHeight: 1.15,
            px: 0.25,
          }}
        >
          {t('preview:navRail.visibility', 'Visibilidad')}
        </Typography>
      </ButtonBase>
    </Box>
  );
};
