"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: LucideIcon;
  delay?: number;
  gradient?: string;
}

// 统计卡片组件 - 带动画效果
export function StatCard({
  title,
  value,
  change,
  icon: Icon,
  delay = 0,
  gradient = "from-blue-500 to-cyan-500",
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02 }}
      className="h-full"
    >
      <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 shadow-lg hover:shadow-xl transition-shadow">
        {/* 背景装饰 */}
        <div className={cn("absolute top-0 right-0 w-32 h-32 opacity-10 blur-3xl bg-gradient-to-br", gradient)} />
        
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <div className={cn("p-2 rounded-lg bg-gradient-to-br", gradient)}>
            <Icon className="h-4 w-4 text-white" />
          </div>
        </CardHeader>
        <CardContent>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.2 }}
            className="text-3xl font-bold"
          >
            {value}
          </motion.div>
          {change && (
            <p className="text-xs text-muted-foreground mt-1">{change}</p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

