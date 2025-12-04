"use client";

import { DashboardHeader } from "@/components/dashboard/header";
import { StatCard } from "@/components/dashboard/stat-card";
import { ChartCard } from "@/components/dashboard/chart-card";
import { ActivityFeed } from "@/components/dashboard/activity-feed";
import {
  Users,
  DollarSign,
  ShoppingCart,
  Zap,
} from "lucide-react";

// 模拟数据
const salesData = [
  { name: "1月", value: 4000 },
  { name: "2月", value: 3000 },
  { name: "3月", value: 5000 },
  { name: "4月", value: 4500 },
  { name: "5月", value: 6000 },
  { name: "6月", value: 5500 },
];

const revenueData = [
  { name: "周一", value: 12000 },
  { name: "周二", value: 19000 },
  { name: "周三", value: 15000 },
  { name: "周四", value: 22000 },
  { name: "周五", value: 18000 },
  { name: "周六", value: 25000 },
  { name: "周日", value: 20000 },
];

const userGrowthData = [
  { name: "Q1", value: 1200 },
  { name: "Q2", value: 1900 },
  { name: "Q3", value: 3000 },
  { name: "Q4", value: 4500 },
];

const categoryData = [
  { name: "电子产品", value: 35 },
  { name: "服装", value: 25 },
  { name: "食品", value: 20 },
  { name: "其他", value: 20 },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <DashboardHeader />
      
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* 统计卡片网格 */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="总销售额"
            value="¥1,234,567"
            change="+23.5% 较上月"
            icon={DollarSign}
            delay={0}
            gradient="from-green-500 to-emerald-500"
          />
          <StatCard
            title="活跃用户"
            value="12,345"
            change="+12.3% 较上月"
            icon={Users}
            delay={0.1}
            gradient="from-blue-500 to-cyan-500"
          />
          <StatCard
            title="订单数量"
            value="8,901"
            change="+8.2% 较上月"
            icon={ShoppingCart}
            delay={0.2}
            gradient="from-purple-500 to-pink-500"
          />
          <StatCard
            title="系统性能"
            value="99.9%"
            change="正常运行"
            icon={Zap}
            delay={0.3}
            gradient="from-orange-500 to-red-500"
          />
        </div>

        {/* 图表区域 */}
        <div className="grid gap-4 md:grid-cols-2">
          <ChartCard
            title="月度销售趋势"
            description="过去6个月的销售数据"
            data={salesData}
            type="area"
            dataKey="value"
            delay={0.4}
            colors={["#3b82f6"]}
          />
          <ChartCard
            title="周收入统计"
            description="本周每日收入情况"
            data={revenueData}
            type="bar"
            dataKey="value"
            delay={0.5}
            colors={["#8b5cf6"]}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <ChartCard
            title="用户增长趋势"
            description="季度用户增长数据"
            data={userGrowthData}
            type="line"
            dataKey="value"
            delay={0.6}
            colors={["#ec4899"]}
          />
          <ChartCard
            title="销售分类占比"
            description="各产品类别销售占比"
            data={categoryData}
            type="pie"
            dataKey="value"
            delay={0.7}
            colors={["#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b"]}
          />
        </div>

        {/* 活动动态 */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="md:col-span-2">
            <ActivityFeed />
          </div>
          <div className="space-y-4">
            <ChartCard
              title="实时流量"
              description="当前在线用户"
              data={[
                { name: "00:00", value: 1200 },
                { name: "04:00", value: 800 },
                { name: "08:00", value: 2000 },
                { name: "12:00", value: 3500 },
                { name: "16:00", value: 2800 },
                { name: "20:00", value: 3200 },
              ]}
              type="line"
              dataKey="value"
              delay={0.8}
              colors={["#10b981"]}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
