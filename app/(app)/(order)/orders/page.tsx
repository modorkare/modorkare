"use client";
import { getOrders } from "@/actions/orders";
import { IOrder } from "@/types";
import { useSession } from "next-auth/react";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Spinner from "@/components/intractive/Spinner";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import Image from "next/image";
import { Button } from "@/components/ui/button";

// Size mapping for display
const sizeMapping: Record<string, string> = {
  S: "50ml",
  M: "100ml",
  L: "150ml",
  XL: "200ml",
  XXL: "250ml",
  XXXL: "500ml",
};

const OrdersPage = () => {
  const { data: session } = useSession();
  const [orders, setOrders] = useState<(IOrder & { productsCount: number })[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        let res;

        if (session?.user) {
          res = await getOrders({ userId: session.user.id });
        } else {
          const orderIds = JSON.parse(localStorage.getItem("orderIds") || "[]");
          if (orderIds && orderIds.length > 0) {
            res = await getOrders({ orderIds });
          }
        }
        if (res?.orders) {
          setOrders(res.orders);
        }
      } catch (err) {
        setError("Failed to fetch orders. Please try again later.");
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [session]);

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto py-8">
        <div
          className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
          role="alert"
        >
          <strong className="font-bold">Error!</strong>
          <span className="block sm:inline"> {error}</span>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container mx-auto py-8 min-h-screen">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-4">Your Orders</h1>
          <p className="text-gray-600 mb-6">
            You haven't placed any orders yet.
          </p>
          <Link
            href="/"
            className="bg-primary text-white px-6 py-2 rounded-md hover:bg-primary-dark transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 overflow-y-auto px-4 text-sm items-center py-8">
      <h1 className="text-5xl font-extrabold  mb-8">Your Orders</h1>
      <div className="flex justify-end w-full px-10">
        {/* <Button asChild>
          <Link href="/replacement">Your Replacements</Link>
        </Button> */}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-2  md:px-10">
        {orders.map((order) => (
          <Card className="pb-0" key={order._id}>
            <CardHeader>
              <div className="flex justify-between">
                <div className=" flex flex-col gap-2">
                  <CardTitle className="text-gray-400/70">Order ID</CardTitle>
                  <CardTitle className="text-xs">#{order._id}</CardTitle>
                </div>
                <div className="flex flex-col md:flex-row gap-2 md:items-center items-end">
                  <Badge className="rounded-full " variant={"outline"}>
                    Estimated Delivery {formatDate(order.deliveredAt)}
                  </Badge>
                  <Badge className="bg-green-200/30 border-none text-green-600 uppercase rounded-full text-sm px-4 py-2">
                    {order.status}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div>
                <h2 className="text-lg font-bold">Order Summary</h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2  mt-4">
                  {order.products.map((product, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 shadow p-2 rounded-lg"
                    >
                      <Image
                        src={product.image || "/payment.png"}
                        alt={product.name || ""}
                        className="w-16 h-16 rounded-lg object-cover"
                        width={64}
                        height={64}
                      />
                      <div className="flex flex-col">
                        <Link
                          href={`/products/${product.productId}`}
                          className="text-sm font-semibold hover:text-primary transition-colors"
                        >
                          {product.name}
                        </Link>
                        <p className="text-sm text-gray-500">
                          Size: {sizeMapping[product.size] || product.size}
                        </p>
                        <p className="text-sm font-medium">
                          {formatCurrency(product.price || 0)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-gray-300/30 rounded-b-xl ">
              <div className="p-5 flex justify-between items-center w-full">
                <div className="flex">
                  <p>{formatCurrency(order.totalAmount || 0)}</p>
                  <p>
                    ({order.productsCount} item
                    {order.productsCount > 1 && "s"})
                  </p>
                </div>
                <Button asChild className="rounded-full">
                  <Link href={`/orders/${order._id}`}> Details</Link>
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default OrdersPage;
