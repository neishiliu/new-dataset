'use client';

import React from 'react';
import { Box, Typography, useTheme, Paper } from '@mui/material';
import { Select } from 'antd';
import { useTranslation } from 'react-i18next';
import { useRouter } from 'next/navigation';
import { useSetAtom } from 'jotai';
import { modelConfigListAtom, selectedModelInfoAtom } from '@/lib/store';
import { toast } from 'sonner';
import axios from 'axios';

// Icons
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

// 样式
import * as styles from './contextBarStyles';

export default function ContextBar({ projects = [], currentProjectId, sx }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const router = useRouter();

  // Jotai atoms
  const setConfigList = useSetAtom(modelConfigListAtom);
  const setSelectedModelInfo = useSetAtom(selectedModelInfoAtom);

  // Get current project
  const currentProject = projects.find(p => p.id === currentProjectId);

  const handleProjectChange = async newProjectId => {
    if (newProjectId === '__back_to_workspace') {
      router.push('/');
      return;
    }
    if (newProjectId === currentProjectId) {
      return;
    }

    try {
      // Fetch model config for new project
      const response = await axios.get(`/api/projects/${newProjectId}/model-config`);
      setConfigList(response.data.data);

      if (response.data.defaultModelConfigId) {
        const defaultModel = response.data.data.find(item => item.id === response.data.defaultModelConfigId);
        setSelectedModelInfo(defaultModel || null);
      } else {
        setSelectedModelInfo(null);
      }

      // Navigate to the new project's text-split page
      router.push(`/projects/${newProjectId}/text-split`);
    } catch (error) {
      console.error('Error switching project:', error);
      toast.error(t('common.error', 'Error switching project'));
    }
  };

  if (!currentProjectId || !currentProject) {
    return null;
  }

  return (
    <Paper
      elevation={0}
      component="nav"
      aria-label={t('common.contextNavigation', 'Context navigation')}
      sx={[styles.getContextBarPaperStyles(theme), sx]}
    >
      <Box sx={styles.contextBarContainerStyles}>
        <Select
          showSearch
          value={currentProjectId || undefined}
          placeholder={t('projects.selectProject', 'Select Project')}
          optionFilterProp="label"
          options={[
            {
              value: '__back_to_workspace',
              label: (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <ArrowBackIcon fontSize="small" />
                  <Typography variant="body2">{t('projects.backToWorkspace', '返回项目空间')}</Typography>
                </Box>
              )
            },
            ...projects.map(project => ({
              value: project.id,
              label: project.name
            }))
          ]}
          onChange={handleProjectChange}
          style={{ width: '100%' }}
          popupMatchSelectWidth={false}
        />
      </Box>
    </Paper>
  );
}
