"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import AppAreaChat from "@/components/AppAreaChart";
import AppBarChat from "@/components/AppBarChat";
import AppPieChart from "@/components/AppPieChart";
import CartList from "@/components/CartList";
import TodoList from "@/components/TodoList";

const Page = () => {
  const router = useRouter();

  useEffect(() => {
    const token = document.cookie.includes("token=");

    if (!token) {
      router.replace("/auth");
    }
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-4 gap-4">
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2">
        <AppBarChat />
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg">
        <TodoList />
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg">
        <AppPieChart />
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg">
        <CartList title="latestTransaction" />
      </div>
      <div className="bg-primary-foreground p-4 rounded-lg lg:col-span-2 xl:col-span-1 2xl:col-span-2">
        <AppAreaChat />
      </div>
    </div>
  );
};

export default Page;