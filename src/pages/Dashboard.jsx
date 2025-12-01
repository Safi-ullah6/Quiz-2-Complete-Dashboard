import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Package,
  ShoppingCart,
  DollarSign,
  Users,
  TrendingUp,
  AlertTriangle,
  Clock,
  Loader2
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    const fetchDashboard = async () => {
      try {
        setLoading(true);
        setError("");

        // Fetch user info
        const userRes = await fetch("/api/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (userRes.status === 401 || userRes.status === 403 || userRes.status === 404) {
          localStorage.removeItem("token");
          try {
            window.dispatchEvent(new Event("authChange"));
          } catch { }
          navigate("/login");
          return;
        }

        if (!userRes.ok) throw new Error("Failed to fetch user data");
        const userData = await userRes.json();
        setUser(userData.user);

        // Only fetch admin metrics if user is admin
        if (userData.user?.role === "admin") {
          try {
            const metricsRes = await fetch("/api/admin/metrics", {
              headers: { Authorization: `Bearer ${token}` },
            });
            if (metricsRes.ok) {
              const m = await metricsRes.json();
              setMetrics(m);
            }

            const ordersRes = await fetch("/api/admin/recent-orders", {
              headers: { Authorization: `Bearer ${token}` },
            });
            if (ordersRes.ok) {
              const o = await ordersRes.json();
              setRecentOrders(o.orders || []);
            }

            const stockRes = await fetch("/api/admin/low-stock", {
              headers: { Authorization: `Bearer ${token}` },
            });
            if (stockRes.ok) {
              const s = await stockRes.json();
              setLowStock(s.products || []);
            }
          } catch (err) {
            console.error("Error fetching admin data:", err);
          }
        }
      } catch (err) {
        setError(err.message || "An error occurred");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [navigate]);


  const MetricCard = ({ title, value, icon: Icon, trend }) => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {trend && (
          <p className="text-xs text-muted-foreground mt-1">
            {trend}
          </p>
        )}
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <div className="container mx-auto p-6 max-w-7xl">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <span className="ml-2 text-muted-foreground">Loading dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome, {user?.name || "User"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {user?.role === "admin" ? "Admin Dashboard" : "User Dashboard"}
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-md mb-6">
          {error}
        </div>
      )}

      {/* Admin Metrics */}
      {user?.role === "admin" && metrics && (
        <>
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Overview</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <MetricCard
                title="Total Products"
                value={metrics.totalProducts || 0}
                icon={Package}
              />
              <MetricCard
                title="Total Orders"
                value={metrics.totalOrders || 0}
                icon={ShoppingCart}
              />
              <MetricCard
                title="Total Revenue"
                value={`$${(metrics.totalRevenue || 0).toFixed(2)}`}
                icon={DollarSign}
              />
              <MetricCard
                title="Total Users"
                value={metrics.totalUsers || 0}
                icon={Users}
              />
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">Today's Activity</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <MetricCard
                title="Today's Orders"
                value={metrics.todayOrders || 0}
                icon={TrendingUp}
              />
              <MetricCard
                title="Today's Revenue"
                value={`$${(metrics.todayRevenue || 0).toFixed(2)}`}
                icon={DollarSign}
              />
              <MetricCard
                title="Low Stock Items"
                value={metrics.lowStockCount || 0}
                icon={AlertTriangle}
              />
              <MetricCard
                title="Pending Orders"
                value={metrics.pendingOrders || 0}
                icon={Clock}
              />
            </div>
          </div>

          {/* Recent Orders */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold">Recent Orders</h2>
              <Button variant="outline" size="sm" asChild>
                <Link to="/admin/orders">View All</Link>
              </Button>
            </div>
            {recentOrders.length > 0 ? (
              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Product</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentOrders.map((order) => (
                      <TableRow key={order._id}>
                        <TableCell className="font-medium">
                          #{order._id.slice(-6)}
                        </TableCell>
                        <TableCell>{order.user?.name || "N/A"}</TableCell>
                        <TableCell>
                          {order.product?.title || "N/A"}
                        </TableCell>
                        <TableCell>${order.totalAmount?.toFixed(2) || "0.00"}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              order.status === "delivered"
                                ? "default"
                                : order.status === "pending"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {order.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {new Date(order.createdAt).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            ) : (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  No recent orders
                </CardContent>
              </Card>
            )}
          </div>

          {/* Low Stock Alerts */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold">Low Stock Alerts</h2>
              <Button variant="outline" size="sm" asChild>
                <Link to="/admin/products">Manage Products</Link>
              </Button>
            </div>
            {lowStock.length > 0 ? (
              <Card>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Product</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead>Price</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lowStock.map((product) => (
                      <TableRow key={product._id}>
                        <TableCell className="font-medium">
                          {product.title}
                        </TableCell>
                        <TableCell className="capitalize">
                          {product.category}
                        </TableCell>
                        <TableCell>
                          <Badge variant="destructive">{product.stock}</Badge>
                        </TableCell>
                        <TableCell>${product.price?.toFixed(2) || "0.00"}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            ) : (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  All products are well stocked
                </CardContent>
              </Card>
            )}
          </div>
        </>
      )}

      {/* Regular User Dashboard */}
      {user?.role !== "admin" && (
        <Card>
          <CardHeader>
            <CardTitle>Welcome to Male Fashion</CardTitle>
            <CardDescription>
              Browse our collection and place your orders
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link to="/">Browse Products</Link>
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
