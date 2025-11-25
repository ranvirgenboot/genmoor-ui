import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SelectButton, SelectButtonChangeEvent } from 'primereact/selectbutton'
import { Calendar } from 'primereact/calendar'
import {
  CustomerPayload,
  ErrorResponse,
  GetUserResponse,
  TechnicianPayload,
  TechnicianResponse,
} from '../../../Type/ApiTypes'
import { Params } from '../../../Type/CommonType'
import Header from '../../Layout/LayoutComponents/Header'
import DataTableComponent from '../../CommonComponent/Table/DataTableComponent'
import InputTextWithHeader from '../../CommonComponent/Table/InputTextWithHeader'
import { properties } from '../../Utils/MeassageProperties'
import { ProgressSpinner } from 'primereact/progressspinner'
import { ActionButtonColumnProps } from '../../../Type/Components/TableTypes'
import {
  useGetTechnicianDataMutation,
  useGetOpenWorkOrdersMutation,
  useGetClosedWorkOrdersMutation,
} from '../../../Services/MoorManage/MoormanageApi'
import { useSelector } from 'react-redux'
import { selectCustomerId } from '../../../Store/Slice/userSlice'
import { Toast } from 'primereact/toast'
import { Paginator } from 'primereact/paginator'
import { Dialog } from 'primereact/dialog'
import AddWorkOrders from '../../Moorserve/WorkOrders/AddWorkOrders'
import { CustomerfirstLastName, firstLastName } from '../../Helper/Helper'
import { TechnicianTableColumnStyle, WorkOrdersColumnStyle } from '../../Utils/Style'
import { brandTheme } from '../../../Theme/ThemeColors'

const Technicians = () => {
  const [dateFrom, setDateFrom] = useState<any>()
  const [dateTo, setDateTo] = useState<any>()
  const [filterDateFrom, setFilterDateFrom] = useState<any>()
  const [filterDateTo, setFilterDateTo] = useState<any>()
  const [isLoading, setIsLoading] = useState(false)
  const [technicianData, setTechnicianData] = useState<TechnicianPayload[]>([])
  const [filteredTechnicianData, setFilteredTechnicianData] = useState<TechnicianPayload[]>([])
  const [getTechnicians] = useGetTechnicianDataMutation()
  const [getOpenWork] = useGetOpenWorkOrdersMutation()
  const [getWorkedClosed] = useGetClosedWorkOrdersMutation()
  const [getOpenWorkOrderData, setGetOpenWorkOrderData] = useState<CustomerPayload[]>([])
  const [searchText, setSearchText] = useState('')
  const [selectedProduct, setSelectedProduct] = useState()
  const [technicianId, setTechnicianId] = useState()
  const [selectedWorkOrderRowData, setSelectedWorkOredrRowData] = useState<any>()
  const [addWorkOrderModal, setAddWorkOrderModal] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const toast = useRef<Toast>(null)
  const selectedCustomerId = useSelector(selectCustomerId)
  const [pageNumber, setPageNumber] = useState(0)
  const [pageNumber1, setPageNumber1] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [totalRecords, setTotalRecords] = useState<number>()
  const [pageNumberTwo, setPageNumberTwo] = useState(0)
  const [pageNumber2, setPageNumber2] = useState(0)
  const [pageSizeTwo, setPageSizeTwo] = useState(10)
  const [totalRecordsTwo, setTotalRecordsTwo] = useState<number>()
  const [openWorkOrder, setOpenWorkOrder] = useState<number>(0)
  const [completedWorkOrder, setCompletedOrder] = useState<number>(0)
  const options: string[] = [`Open (${openWorkOrder})`, `Completed (${completedWorkOrder})`]
  const [value, setValue] = useState<string>(options[0])

  // DUMMY DATA - Replace with backend data when needed
  const dummyTechnicians = [
    { id: 7001, name: 'John', lastName: 'Smith', openWorkOrder: 5, closeWorkOrder: 12 },
    { id: 7002, name: 'Maria', lastName: 'Garcia', openWorkOrder: 3, closeWorkOrder: 18 },
    { id: 7003, name: 'William', lastName: 'Johnson', openWorkOrder: 7, closeWorkOrder: 15 },
    { id: 7004, name: 'Patricia', lastName: 'Williams', openWorkOrder: 4, closeWorkOrder: 20 },
    { id: 7005, name: 'Richard', lastName: 'Jones', openWorkOrder: 6, closeWorkOrder: 14 },
    { id: 7006, name: 'Jennifer', lastName: 'Miller', openWorkOrder: 2, closeWorkOrder: 22 },
    { id: 7007, name: 'Charles', lastName: 'Davis', openWorkOrder: 8, closeWorkOrder: 16 },
  ]

  const dummyTechnicianWorkOrders = [
    { id: 8001, mooringResponseDto: { mooringNumber: 'MR-2024-001' }, firstName: 'James', lastName: 'Mitchell', dueDate: '2024-04-05' },
    { id: 8002, mooringResponseDto: { mooringNumber: 'MR-2024-002' }, firstName: 'Sarah', lastName: 'Anderson', dueDate: '2024-04-08' },
    { id: 8003, mooringResponseDto: { mooringNumber: 'MR-2024-003' }, firstName: 'Robert', lastName: 'Thompson', dueDate: '2024-04-10' },
    { id: 8004, mooringResponseDto: { mooringNumber: 'MR-2024-004' }, firstName: 'Emily', lastName: 'Davis', dueDate: '2024-04-12' },
    { id: 8005, mooringResponseDto: { mooringNumber: 'MR-2024-005' }, firstName: 'Michael', lastName: 'Wilson', dueDate: '2024-04-15' },
    { id: 8006, mooringResponseDto: { mooringNumber: 'MR-2024-006' }, firstName: 'Jessica', lastName: 'Martinez', dueDate: '2024-04-18' },
    { id: 8007, mooringResponseDto: { mooringNumber: 'MR-2024-007' }, firstName: 'David', lastName: 'Brown', dueDate: '2024-04-20' },
  ]

  const techniciansTableData = dummyTechnicians
  // const techniciansTableData = technicianData

  const technicianWorkOrdersTableData = dummyTechnicianWorkOrders
  // const technicianWorkOrdersTableData = getOpenWorkOrderData

  const onPageChange = (event: any) => {
    setPageNumber(event.page)
    setPageNumber1(event.first)
    setPageSize(event.rows)
  }

  const onPageChangeTwo = (event: any) => {
    setPageNumberTwo(event.page)
    setPageNumber2(event.first)
    setPageSizeTwo(event.rows)
  }
  const TechnicianTableColumn = useMemo(
    () => [
      {
        id: 'id',
        label: 'ID',
        style: {
          ...TechnicianTableColumnStyle,
          width: '4vw',
        },
      },
      {
        id: 'name',
        label: 'Technicians Name',
        body: CustomerfirstLastName,
        style: TechnicianTableColumnStyle,
      },
      { id: 'openWorkOrder', label: 'Open Work Orders', style: TechnicianTableColumnStyle },
      { id: 'closeWorkOrder', label: 'Completed Jobs', style: TechnicianTableColumnStyle },
    ],
    [],
  )

  const handleModalClose = () => {
    setAddWorkOrderModal(false)
    setModalVisible(false)
    setSelectedWorkOredrRowData('')
  }

  const handleActionClick = (row: any) => {
    setSelectedWorkOredrRowData(row)
    setAddWorkOrderModal(true)
    setModalVisible(true)
  }

  const WorkOrdersColumn = useMemo(
    () => [
      {
        id: 'id',
        label: 'ID',
        style: {
          ...WorkOrdersColumnStyle,
          width: '4vw',
        },
      },
      { id: 'mooringResponseDto.mooringNumber', label: 'Mooring', style: WorkOrdersColumnStyle },
      {
        id: 'firstName',
        label: 'Customer Name',
        body: firstLastName,
        style: WorkOrdersColumnStyle,
      },
      { id: 'dueDate', label: 'Due Date', style: WorkOrdersColumnStyle },
    ],
    [],
  )

  const WorkOrderActionColumn: ActionButtonColumnProps = {
    header: 'Action',
    buttons: [
      {
        color: 'black',
        label: 'View',
        filled: true,
        onClick: (row) => {
          handleActionClick(row)
        },
      },
    ],
    headerStyle: WorkOrdersColumnStyle,
    style: { borderBottom: '1px solid #D5E1EA', fontWeight: '' },
  }

  const formatDate = (dateString: any) => {
    const date = new Date(dateString)
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const year = date.getFullYear()
    return `${month}/${day}/${year}`
  }

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value)
  }

  const handleWorkOrder = (rowData: any) => {
    setTechnicianId(rowData?.id)
    setSelectedProduct(rowData)

    setOpenWorkOrder(rowData?.openWorkOrder)
    setCompletedOrder(rowData?.closeWorkOrder)

    if (!dateFrom || !dateTo) {
      setFilterDateFrom(undefined)
      setFilterDateTo(undefined)
    }

    if (technicianId) {
      if (value.includes('Open')) {
        getOpenWorkOrder(technicianId)
      } else {
        getClosedWorkOrder(technicianId)
      }
    }
  }

  const getTechniciansData = useCallback(async () => {
    setIsLoading(true)
    try {
      let params: Params = {}
      if (searchText) {
        params.searchText = searchText
      }
      if (pageNumber) {
        params.pageNumber = pageNumber
      }
      if (pageSize) {
        params.pageSize = pageSize
      }

      const response = await getTechnicians(params).unwrap()
      const { status, content, message, totalSize } = response as TechnicianResponse
      if (status === 200 && Array.isArray(content)) {
        if (content.length > 0) {
          setIsLoading(false)
          setTechnicianData(content)
          setSelectedProduct(content[0])
          setTechnicianId(content[0]?.id)
          setFilteredTechnicianData(content)
          setTotalRecords(totalSize)
          setOpenWorkOrder(content[0]?.openWorkOrder)
          setCompletedOrder(content[0]?.closeWorkOrder)
        } else {
          setIsLoading(false)
          setGetOpenWorkOrderData([])
          setTechnicianData([])
        }
      } else {
        setIsLoading(false)
        setGetOpenWorkOrderData([])
        toast?.current?.show({
          severity: 'error',
          summary: 'Error',
          detail: message,
          life: 3000,
        })
      }
    } catch (error) {
      setIsLoading(false)
      const { message: msg } = error as ErrorResponse
      console.error('Error occurred while fetching customer data:', msg)
    }
  }, [searchText, getTechnicians, pageSize, pageNumber, openWorkOrder, completedWorkOrder])

  const getOpenWorkOrder = useCallback(
    async (id: any) => {
      setIsLoading(true)
      try {
        const response = await getOpenWork({
          technicianId: id,
          pageNumber: pageNumberTwo,
          pageSize: pageSizeTwo,
          filterDateFrom: filterDateFrom,
          filterDateTo: filterDateTo,
        }).unwrap()
        const { status, message, content, totalSize } = response as GetUserResponse
        if (status === 200 && Array.isArray(content)) {
          setIsLoading(false)
          setValue(options[0])
          setGetOpenWorkOrderData(content)
          setTotalRecordsTwo(totalSize)
          setOpenWorkOrder(totalSize)
        } else {
          setIsLoading(false)
          toast?.current?.show({
            severity: 'error',
            summary: 'Error',
            detail: message,
            life: 3000,
          })
        }
      } catch (error) {
        setIsLoading(false)
        console.error('Error occurred while fetching customer data:', error)
      }
    },
    [
      technicianId,
      value,
      pageSizeTwo,
      pageNumberTwo,
      filterDateFrom,
      filterDateTo,
      getOpenWorkOrderData,
      openWorkOrder,
    ],
  )

  const getClosedWorkOrder = useCallback(
    async (id: any) => {
      setIsLoading(true)
      try {
        const response = await getWorkedClosed({
          technicianId: id,
          pageNumber: pageNumberTwo,
          pageSize: pageSizeTwo,
          filterDateFrom: filterDateFrom,
          filterDateTo: filterDateTo,
        }).unwrap()
        const { status, message, content, totalSize } = response as GetUserResponse
        if (status === 200 && Array.isArray(content)) {
          setIsLoading(false)
          setValue(options[1])
          setGetOpenWorkOrderData(content)
          setTotalRecordsTwo(totalSize)
          setCompletedOrder(totalSize)
        } else {
          setIsLoading(false)
          toast?.current?.show({
            severity: 'error',
            summary: 'Error',
            detail: message,
            life: 3000,
          })
        }
      } catch (error) {
        setIsLoading(false)
        console.error('Error occurred while fetching customer data:', error)
      }
    },
    [
      technicianId,
      value,
      pageSizeTwo,
      pageNumberTwo,
      filterDateFrom,
      filterDateTo,
      completedWorkOrder,
    ],
  )

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (!dateFrom) {
        setFilterDateFrom(undefined)
      } else if (!dateTo) {
        setFilterDateTo(undefined)
      }

      if (technicianId) {
        if (value.includes('Open')) {
          getOpenWorkOrder(technicianId)
        } else {
          getClosedWorkOrder(technicianId)
        }
      }
    }, 600)
    return () => clearTimeout(timeoutId)
  }, [
    technicianId,
    value,
    pageSizeTwo,
    pageNumberTwo,
    filterDateFrom,
    filterDateTo,
    openWorkOrder,
    completedWorkOrder,
    !dateFrom,
    !dateTo,
  ])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (technicianId && filterDateFrom && filterDateTo) {
        getOpenWorkOrder(technicianId)
        getClosedWorkOrder(technicianId)
      }
    }, 600)
    return () => clearTimeout(timeoutId)
  }, [technicianId, filterDateFrom, filterDateTo])

  useEffect(() => {
    if (dateFrom && dateTo) {
      setFilterDateFrom(formatDate(dateFrom))
      setFilterDateTo(formatDate(dateTo))
    }
  }, [dateFrom, dateTo])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      getTechniciansData()
    }, 600)
    return () => clearTimeout(timeoutId)
  }, [searchText, selectedCustomerId, pageSize, pageNumber])

  return (
    <>
      {/* <Toast ref={toast} /> */}
      <div style={{ height: '150vh' }}>
        <Header header="GENMOOR MANAGE/Technicians" />
        <div className="flex justify-end mr-[54px] mt-6">
          <div className="flex gap-4 items-center">
            <div className="">
              <p style={{ color: brandTheme.accent, fontWeight: '600' }}>Filter order by Date</p>
            </div>
            <div
              className="flex-auto"
              style={{
                position: 'relative',
                border: '1px solid #D5E1EA',
                borderRadius: '5px',
                display: 'flex',
                gap: '8px',
                padding: '8px',
              }}>
              <div
                data-testid="BiCalendarAlt"
                style={{ flex: '1', display: 'flex', justifyContent: 'center' }}>
                <Calendar
                  value={dateFrom}
                  onChange={(e) => {
                    setDateFrom(e.value || null)
                  }}
                  placeholder="   From:  mm/dd/yyyy"
                  className="h-10"
                  id="calender"
                  showIcon
                />
              </div>
              <div
                data-testid="BiCalendarAltTwo"
                style={{ flex: '1', display: 'flex', justifyContent: 'center' }}>
                <Calendar
                  value={dateTo}
                  onChange={(e) => {
                    setDateTo(e.value || null)
                  }}
                  placeholder="   To:  mm/dd/yyyy"
                  className="h-10"
                  id="calender"
                  showIcon
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex lg:flex-row justify-around md:flex-col mt-3">
          <div
            style={{
              width: '700px',
              backgroundColor: '#FFFFFF',
              border: '1px solid #D5E1EA',
              borderRadius: '5px',
              marginLeft: '3rem',
            }}>
            <div className="bg-theme-gradient rounded-tl-[10px] rounded-tr-[10px] text-white">
              <h1 className="p-4 text-xl font-extrabold">{properties.Technician}</h1>
            </div>
            <InputTextWithHeader
              value={searchText}
              onChange={handleSearch}
              placeholder="Search by name, ID..."
              inputTextStyle={{
                height: '44px',
                width: '100%',
                cursor: 'pointer',
                fontSize: '',
                color: '#000000',
                border: '1px solid #D5E1EA',
                paddingLeft: '40px',
                borderRadius: '5px',
              }}
              iconStyle={{
                position: 'absolute',
                left: '15px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '18px',
                height: '18px',
              }}
            />

            <div
              data-testid="technician-data"
              className="flex flex-col mt-[3px] table-container "
              style={{ height: 'calc(100vh - 350px)' }}>
              <div className="flex-grow relative overflow-auto">
                <DataTableComponent
                  columns={TechnicianTableColumn}
                  scrollable={true}
                  tableStyle={{
                    fontSize: '12px',
                    color: '#000000',
                    fontWeight: 600,
                    backgroundColor: '#FFFFFF',
                    cursor: 'pointer',
                  }}
                  onRowClick={(row) => {
                    handleWorkOrder(row.data)
                  }}
                  onSelectionChange={(e) => {
                    setSelectedProduct(e.value)
                  }}
                  selection={selectedProduct}
                  data={techniciansTableData}
                  emptyMessage={
                    <div className="text-center mt-40 mb-10">
                      <img
                        src="/assets/images/empty.png"
                        alt="Empty Data"
                        className="w-20 mx-auto mb-4"
                      />
                      <p className="text-gray-500 text-lg ">{properties.noDataMessage}</p>
                    </div>
                  }
                  style={{ borderBottom: '1px solid #D5E1EA', fontWeight: '500' }}
                />
              </div>
              <div data-testid="progressOne">
                {isLoading && (
                  <ProgressSpinner
                    style={{
                      position: 'absolute',
                      top: '60%',
                      left: '25%',
                      transform: 'translate(-50%, -50%)',
                      width: '50px',
                      height: '50px',
                    }}
                    strokeWidth="4"
                  />
                )}
              </div>
              <div data-testid="PaginatorOne" className="mt-auto">
                <Paginator
                  first={pageNumber1}
                  rows={pageSize}
                  totalRecords={totalRecords}
                  rowsPerPageOptions={[5, 10, 20, 30]}
                  onPageChange={onPageChange}
                  style={{
                    position: 'sticky',
                    bottom: 0,
                    zIndex: 1,
                    backgroundColor: 'white',
                    borderTop: '1px solid #D5E1EA',
                    padding: '0.5rem',
                    marginBottom: '-14px',
                  }}
                />
              </div>
            </div>
          </div>

          <div
            className={`md:ml-12 md:mt-3 lg:mt-0  `}
            style={{
              flexGrow: 1,
              borderRadius: '5px',
              border: '1px solid #D5E1EA',
              backgroundColor: '#FFFFFF',
              marginRight: '50px',
              width: '700px',
            }}>
            <div
              className="flex items-center justify-between rounded-tl-[10px] rounded-tr-[10px]"
              style={{
                background: brandTheme.gradient,
                color: '#FFFFFF',
                padding: '16px 24px',
                marginBottom: '1rem',
              }}>
              <span className="font-bold text-lg">{properties.workOrderHeader}</span>
              <div className="card flex justify-content-center">
                <SelectButton
                  data-testid="selectButton"
                  value={value}
                  onChange={(e: SelectButtonChangeEvent) => {
                    if (e.value) {
                      setValue(e.value)
                    }
                  }}
                  options={options}
                  className="selectButton neutral-select"
                />
              </div>
            </div>

            <div
              data-testid="workOrder"
              className="flex flex-col mt-[3px] table-container"
              style={{ height: 'calc(100vh - 298px)' }}>
              <div className="flex-grow relative overflow-auto">
                <DataTableComponent
                  columns={WorkOrdersColumn}
                  actionButtons={WorkOrderActionColumn}
                  scrollable={true}
                  tableStyle={{
                    fontSize: '12px',
                    color: '#000000',
                    fontWeight: 600,
                    backgroundColor: '#FFFFFF',
                    cursor: 'pointer',
                  }}
                  onSelectionChange={(e) => {
                    setSelectedProduct(e.value)
                  }}
                  data={technicianWorkOrdersTableData}
                  emptyMessage={
                    <div className="text-center mt-40 mb-10">
                      <img
                        src="/assets/images/empty.png"
                        alt="Empty Data"
                        className="w-20 mx-auto mb-4"
                      />
                      <p className="text-gray-500 text-lg ">{properties.noDataMessage}</p>
                    </div>
                  }
                  style={{ borderBottom: '1px solid #D5E1EA', fontWeight: '500' }}
                />
                <div data-testid="progressTwo">
                  {isLoading && (
                    <ProgressSpinner
                      style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '50px',
                        height: '50px',
                      }}
                      strokeWidth="4"
                    />
                  )}
                </div>
              </div>
              <div data-testid="Paginator" className="mt-auto">
                <Paginator
                  first={pageNumber2}
                  rows={pageSizeTwo}
                  totalRecords={totalRecordsTwo}
                  rowsPerPageOptions={[5, 10, 20, 30]}
                  onPageChange={onPageChangeTwo}
                  style={{
                    position: 'sticky',
                    bottom: 0,
                    zIndex: 1,
                    backgroundColor: 'white',
                    borderTop: '1px solid #D5E1EA',
                    padding: '0.5rem',
                    marginBottom: '-22px',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* for view button */}
      <Dialog
        position="center"
        style={{
          width: '851px',
          minWidth: '851px',
          height: '526px',
          minHeight: '526px',
          borderRadius: '1rem',
          fontWeight: '400',
          cursor: 'alias',
        }}
        draggable={false}
        headerStyle={{ cursor: 'alias' }}
        visible={addWorkOrderModal}
        onHide={handleModalClose}
        header={<h1 className="text-xl font-extrabold text-black ml-4">Work Order</h1>}>
        <AddWorkOrders
          workOrderData={selectedWorkOrderRowData}
          isTechnician={true}
          editModeWorkOrder={true}
          setVisible={() => {
            setAddWorkOrderModal(false)
            setModalVisible(false)
          }}
          closeModal={() => {
            handleModalClose()
            setModalVisible(false)
          }}
        />
      </Dialog>
    </>
  )
}

export default Technicians
