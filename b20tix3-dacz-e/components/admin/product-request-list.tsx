"use client"
import { Check, X, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { updateProductRequestStatus, type ProductRequest } from "@/lib/store"

interface ProductRequestListProps {
  requests: ProductRequest[]
  onUpdate: () => void
}

export function ProductRequestList({ requests, onUpdate }: ProductRequestListProps) {
  const handleStatusUpdate = (id: string, status: ProductRequest["status"]) => {
    updateProductRequestStatus(id, status)
    onUpdate()
  }

  if (requests.length === 0) {
    return (
      <div className="flex h-64 flex-col items-center justify-center rounded-lg border-2 border-dashed bg-muted/30">
        <p className="text-lg text-muted-foreground">No product requests yet</p>
      </div>
    )
  }

  return (
    <div className="rounded-md border bg-white">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Product Name</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {requests.map((request) => (
            <TableRow key={request.id}>
              <TableCell className="font-medium">{request.productName}</TableCell>
              <TableCell className="max-w-xs truncate" title={request.description}>
                {request.description}
              </TableCell>
              <TableCell>{request.customerEmail}</TableCell>
              <TableCell>{new Date(request.createdAt).toLocaleDateString()}</TableCell>
              <TableCell>
                <Badge
                  variant={
                    request.status === "fulfilled"
                      ? "default"
                      : request.status === "rejected"
                        ? "destructive"
                        : "secondary"
                  }
                >
                  {request.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50"
                    onClick={() => handleStatusUpdate(request.id, "fulfilled")}
                    disabled={request.status === "fulfilled"}
                    title="Mark as Fulfilled"
                  >
                    <Check className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={() => handleStatusUpdate(request.id, "rejected")}
                    disabled={request.status === "rejected"}
                    title="Reject Request"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-yellow-600 hover:text-yellow-700 hover:bg-yellow-50"
                    onClick={() => handleStatusUpdate(request.id, "pending")}
                    disabled={request.status === "pending"}
                    title="Mark as Pending"
                  >
                    <Clock className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
