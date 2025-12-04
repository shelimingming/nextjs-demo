"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, TrendingUp, Users, Zap } from "lucide-react";

interface ActivityItem {
  id: string;
  title: string;
  description: string;
  time: string;
  type: "success" | "warning" | "info" | "error";
  icon: typeof Activity;
}

// 活动动态组件
export function ActivityFeed() {
  const activities: ActivityItem[] = [
    {
      id: "1",
      title: "新用户注册",
      description: "今日新增 127 位用户",
      time: "2 分钟前",
      type: "success",
      icon: Users,
    },
    {
      id: "2",
      title: "系统性能提升",
      description: "响应时间降低 23%",
      time: "15 分钟前",
      type: "info",
      icon: Zap,
    },
    {
      id: "3",
      title: "销售增长",
      description: "本月销售额增长 45%",
      time: "1 小时前",
      type: "success",
      icon: TrendingUp,
    },
    {
      id: "4",
      title: "系统维护",
      description: "计划在今晚 22:00 进行维护",
      time: "2 小时前",
      type: "warning",
      icon: Activity,
    },
  ];

  const getBadgeVariant = (type: ActivityItem["type"]) => {
    switch (type) {
      case "success":
        return "success";
      case "warning":
        return "warning";
      case "error":
        return "destructive";
      default:
        return "default";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <Card className="border-0 shadow-lg bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
        <CardHeader>
          <CardTitle>实时动态</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {activities.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500">
                  <Icon className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{activity.title}</p>
                    <Badge variant={getBadgeVariant(activity.type)}>
                      {activity.type}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {activity.description}
                  </p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </motion.div>
            );
          })}
        </CardContent>
      </Card>
    </motion.div>
  );
}

