'use client';

import React, { useMemo, useState, useEffect } from 'react';
import { Box, IconButton, Tooltip, useTheme as useMuiTheme } from '@mui/material';
import { Layout, Menu } from 'antd';
import { useTranslation } from 'react-i18next';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import MenuIcon from '@mui/icons-material/Menu';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import TokenOutlinedIcon from '@mui/icons-material/TokenOutlined';
import QuestionAnswerOutlinedIcon from '@mui/icons-material/QuestionAnswerOutlined';
import DatasetOutlinedIcon from '@mui/icons-material/DatasetOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import ScienceOutlinedIcon from '@mui/icons-material/ScienceOutlined';
import StorageIcon from '@mui/icons-material/Storage';
import ChatIcon from '@mui/icons-material/Chat';
import ImageIcon from '@mui/icons-material/Image';
import MoreVertIcon from '@mui/icons-material/MoreVert';

// 样式
import * as styles from './styles';

// 子组件
import ActionButtons from './ActionButtons';
import ContextBar from './ContextBar';

const { Sider } = Layout;

export default function Navbar({ projects = [], currentProject }) {
  const { t } = useTranslation();
  const pathname = usePathname();
  const theme = useMuiTheme();
  const { resolvedTheme, setTheme } = useTheme();
  const isProjectDetail = pathname.includes('/projects/') && pathname.split('/').length > 3;

  const [collapsed, setCollapsed] = useState(false);
  const [openKeys, setOpenKeys] = useState([]);

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  const selectedKey = useMemo(() => {
    if (!currentProject) {
      return '';
    }
    if (pathname.includes('/text-split')) {
      return `/projects/${currentProject}/text-split`;
    }
    if (pathname.includes('/images')) {
      return `/projects/${currentProject}/images`;
    }
    if (pathname.includes('/distill')) {
      return `/projects/${currentProject}/distill`;
    }
    if (pathname.includes('/questions')) {
      return `/projects/${currentProject}/questions`;
    }
    if (pathname.includes('/datasets')) {
      return `/projects/${currentProject}/datasets`;
    }
    if (pathname.includes('/multi-turn')) {
      return `/projects/${currentProject}/multi-turn`;
    }
    if (pathname.includes('/image-datasets')) {
      return `/projects/${currentProject}/image-datasets`;
    }
    if (pathname.includes('/settings')) {
      return `/projects/${currentProject}/settings`;
    }
    if (pathname.includes('/playground')) {
      return `/projects/${currentProject}/playground`;
    }
    if (pathname === '/dataset-square') {
      return '/dataset-square';
    }
    return '';
  }, [currentProject, pathname]);

  const defaultOpenKeys = useMemo(() => {
    if (selectedKey.includes('/text-split') || selectedKey.includes('/images')) {
      return ['source'];
    }
    if (selectedKey.includes('/datasets') || selectedKey.includes('/multi-turn') || selectedKey.includes('/image-datasets')) {
      return ['datasets'];
    }
    if (selectedKey.includes('/settings') || selectedKey.includes('/playground') || selectedKey === '/dataset-square') {
      return ['more'];
    }
    return [];
  }, [selectedKey]);

  useEffect(() => {
    if (collapsed) {
      setOpenKeys([]);
      return;
    }
    setOpenKeys(defaultOpenKeys);
  }, [collapsed, defaultOpenKeys]);

  const menuItems = useMemo(() => {
    if (!isProjectDetail) {
      return [];
    }
    return [
      {
        key: 'source',
        icon: <DescriptionOutlinedIcon fontSize="small" />,
        label: t('common.dataSource'),
        children: [
          {
            key: `/projects/${currentProject}/text-split`,
            label: <Link href={`/projects/${currentProject}/text-split`}>{t('textSplit.title')}</Link>
          },
          {
            key: `/projects/${currentProject}/images`,
            label: <Link href={`/projects/${currentProject}/images`}>{t('images.title')}</Link>
          }
        ]
      },
      {
        key: `/projects/${currentProject}/distill`,
        icon: <TokenOutlinedIcon fontSize="small" />,
        label: <Link href={`/projects/${currentProject}/distill`}>{t('distill.title')}</Link>
      },
      {
        key: `/projects/${currentProject}/questions`,
        icon: <QuestionAnswerOutlinedIcon fontSize="small" />,
        label: <Link href={`/projects/${currentProject}/questions`}>{t('questions.title')}</Link>
      },
      {
        key: 'datasets',
        icon: <DatasetOutlinedIcon fontSize="small" />,
        label: t('datasets.management'),
        children: [
          {
            key: `/projects/${currentProject}/datasets`,
            label: (
              <Link href={`/projects/${currentProject}/datasets`}>{t('datasets.singleTurn', '单轮问答数据集')}</Link>
            )
          },
          {
            key: `/projects/${currentProject}/multi-turn`,
            label: <Link href={`/projects/${currentProject}/multi-turn`}>{t('datasets.multiTurn', '多轮对话数据集')}</Link>
          },
          {
            key: `/projects/${currentProject}/image-datasets`,
            label: (
              <Link href={`/projects/${currentProject}/image-datasets`}>{t('datasets.imageQA', '图片问答数据集')}</Link>
            )
          }
        ]
      },
      {
        key: 'more',
        icon: <MoreVertIcon fontSize="small" />,
        label: t('common.more'),
        children: [
          {
            key: `/projects/${currentProject}/settings`,
            label: <Link href={`/projects/${currentProject}/settings`}>{t('settings.title')}</Link>
          },
          {
            key: `/projects/${currentProject}/playground`,
            label: <Link href={`/projects/${currentProject}/playground`}>{t('playground.title')}</Link>
          },
          {
            key: '/dataset-square',
            label: <Link href="/dataset-square">{t('datasetSquare.title')}</Link>
          }
        ]
      }
    ];
  }, [currentProject, isProjectDetail, t]);

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      width={210}
      collapsedWidth={60}
      trigger={null}
      style={styles.getSiderStyles(theme)}
    >
      <Box sx={styles.siderContentStyles}>
        {isProjectDetail && (
          <ContextBar
            projects={projects}
            currentProjectId={currentProject}
            sx={[styles.siderContextBarStyles, collapsed && styles.siderContextBarCollapsedStyles]}
          />
        )}

        {isProjectDetail && (
          <Box sx={styles.siderMenuWrapperStyles}>
            <Menu
              mode="inline"
              theme={theme.palette.mode === 'dark' ? 'dark' : 'light'}
              items={menuItems}
              selectedKeys={selectedKey ? [selectedKey] : []}
              openKeys={openKeys}
              onOpenChange={keys => setOpenKeys(keys)}
              inlineCollapsed={collapsed}
              inlineIndent={12}
              style={styles.getSiderMenuStyles(theme)}
            />
          </Box>
        )}

        {!collapsed && isProjectDetail && (
          <Box sx={styles.siderFooterStyles}>
            <ActionButtons
              theme={theme}
              resolvedTheme={resolvedTheme}
              toggleTheme={toggleTheme}
              isProjectDetail={isProjectDetail}
              currentProject={currentProject}
            />
          </Box>
        )} 

        {/* 折叠/展开按钮 */}
        <Box
          onClick={() => setCollapsed(!collapsed)}
          sx={styles.getCollapseButtonContainerStyles(theme, collapsed)}
        >
          {collapsed
            ? (
              <Box
                component="svg"
                width={16}
                height={16}
                viewBox="0 0 1024 1024"
                sx={styles.getCollapseButtonIconStyles(theme)}
              >
                <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                  <path fill="currentColor" d="m824.88889,170.66667l-625.77778,0a56.88889,56.88889 0 0 0 -56.88889,56.88889l0,568.88888a56.88889,56.88889 0 0 0 56.88889,56.88889l625.77778,0a56.88889,56.88889 0 0 0 56.88889,-56.88889l0,-568.88888a56.88889,56.88889 0 0 0 -56.88889,-56.88889zm0,597.33333a28.44444,28.44444 0 0 1 -28.44445,28.44444l-568.88888,0a28.44444,28.44444 0 0 1 -28.44445,-28.44444l0,-512a28.44444,28.44444 0 0 1 28.44445,-28.44444l568.88888,0a28.44444,28.44444 0 0 1 28.44445,28.44444l0,512z"/>
                  <path fill="currentColor" d="m332.99998,220m49.84444,0l398.75557,0q49.84444,0 49.84444,32.33333l0,517.33339q0,32.33333 -49.84444,32.33333l-398.75557,0q-49.84444,0 -49.84444,-32.33333l0,-517.33339q0,-32.33333 49.84444,-32.33333z"/>
                </g>
              </Box>
            )
            : (
              <Box sx={styles.collapseButtonContentStyles}>
                {/* <CaretLeftOutlined className="text-[14px] text-[#70767F]" /> */}
                <Box
                  component="svg"
                  width={16}
                  height={16}
                  viewBox="0 0 1024 1024"
                  sx={styles.getCollapseButtonIconStyles(theme)}
                >
                  <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                    <path fill="currentColor" d="m824.88889,170.66667l-625.77778,0a56.88889,56.88889 0 0 0 -56.88889,56.88889l0,568.88888a56.88889,56.88889 0 0 0 56.88889,56.88889l625.77778,0a56.88889,56.88889 0 0 0 56.88889,-56.88889l0,-568.88888a56.88889,56.88889 0 0 0 -56.88889,-56.88889zm0,597.33333a28.44444,28.44444 0 0 1 -28.44445,28.44444l-568.88888,0a28.44444,28.44444 0 0 1 -28.44445,-28.44444l0,-512a28.44444,28.44444 0 0 1 28.44445,-28.44444l568.88888,0a28.44444,28.44444 0 0 1 28.44445,28.44444l0,512z"/>
                    <path fill="currentColor" d="m332.99998,220m49.84444,0l398.75557,0q49.84444,0 49.84444,32.33333l0,517.33339q0,32.33333 -49.84444,32.33333l-398.75557,0q-49.84444,0 -49.84444,-32.33333l0,-517.33339q0,-32.33333 49.84444,-32.33333z"/>
                  </g>
                </Box>
                <Box component="span" sx={styles.getCollapseButtonTextStyles(theme)}>
                  收起侧边栏
                </Box>
              </Box>
            )}
        </Box>
      </Box>
    </Sider>
  );
}
