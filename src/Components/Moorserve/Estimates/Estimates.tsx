import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import AddWorkOrders from '../WorkOrders/AddWorkOrders'
import { ErrorResponse, WorkOrderPayload, WorkOrderResponse } from '../../../Type/ApiTypes'
import {
  useGetConvertEstimateToWorkOrderMutation,
  useGetEstimateMutation,
} from '../../../Services/MoorServe/MoorserveApi'
import { ActionButtonColumnProps } from '../../../Type/Components/TableTypes'
import Header from '../../Layout/LayoutComponents/Header'
import { InputText } from 'primereact/inputtext'
import DataTableComponent from '../../CommonComponent/Table/DataTableComponent'
import CustomModal from '../../CustomComponent/CustomModal'
import { useSelector } from 'react-redux'
import { selectCustomerId } from '../../../Store/Slice/userSlice'
import { Toast } from 'primereact/toast'
import { Params } from '../../../Type/CommonType'
import { Paginator } from 'primereact/paginator'
import { ProgressSpinner } from 'primereact/progressspinner'
import { utils, writeFile } from 'xlsx'
import React from 'react'
import { properties } from '../../Utils/MeassageProperties'
import { AddNewButtonStyle } from '../../Utils/Style'
import AddEstimates from './AddEstimates'
import { TechnicianfirstLastName, firstLastName } from '../../Helper/Helper'

const Estimates = () => {
  const selectedCustomerId = useSelector(selectCustomerId)
  const [visible, setVisible] = useState(false)
  const [searchText, setSearchText] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [estimateData, setEstimateData] = useState<WorkOrderPayload[]>([])
  const [selectedCustomer, setSelectedCustomer] = useState<any>(undefined)
  const [editMode, setEditMode] = useState(false)
  const [getEstimate] = useGetEstimateMutation()
  const [convertToWorkOrder] = useGetConvertEstimateToWorkOrderMutation()

  // DUMMY DATA - Replace with backend data when needed
  const dummyEstimates = [
    {
      id: 19001,
      customerResponseDto: { customerId: 'CUST-2024-001' },
      firstName: 'James',
      lastName: 'Mitchell',
      mooringResponseDto: { mooringNumber: 'MR-2024-001' },
      technicianUserResponseDto: { name: 'John', lastName: 'Smith' },
      dueDate: '2024-04-05',
      estimateAmount: 1250,
      workOrderStatusDto: { status: 'Draft' },
    },
    {
      id: 19002,
      customerResponseDto: { customerId: 'CUST-2024-002' },
      firstName: 'Sarah',
      lastName: 'Anderson',
      mooringResponseDto: { mooringNumber: 'MR-2024-002' },
      technicianUserResponseDto: { name: 'Maria', lastName: 'Garcia' },
      dueDate: '2024-04-08',
      estimateAmount: 980.5,
      workOrderStatusDto: { status: 'Sent' },
    },
    {
      id: 19003,
      customerResponseDto: { customerId: 'CUST-2024-003' },
      firstName: 'Robert',
      lastName: 'Thompson',
      mooringResponseDto: { mooringNumber: 'MR-2024-003' },
      technicianUserResponseDto: { name: 'William', lastName: 'Johnson' },
      dueDate: '2024-04-10',
      estimateAmount: 1750.75,
      workOrderStatusDto: { status: 'Approved' },
    },
    {
      id: 19004,
      customerResponseDto: { customerId: 'CUST-2024-004' },
      firstName: 'Emily',
      lastName: 'Davis',
      mooringResponseDto: { mooringNumber: 'MR-2024-004' },
      technicianUserResponseDto: { name: 'Patricia', lastName: 'Williams' },
      dueDate: '2024-04-12',
      estimateAmount: 2100,
      workOrderStatusDto: { status: 'Draft' },
    },
    {
      id: 19005,
      customerResponseDto: { customerId: 'CUST-2024-005' },
      firstName: 'Michael',
      lastName: 'Wilson',
      mooringResponseDto: { mooringNumber: 'MR-2024-005' },
      technicianUserResponseDto: { name: 'Richard', lastName: 'Jones' },
      dueDate: '2024-04-15',
      estimateAmount: 890.25,
      workOrderStatusDto: { status: 'Sent' },
    },
    {
      id: 19006,
      customerResponseDto: { customerId: 'CUST-2024-006' },
      firstName: 'Jessica',
      lastName: 'Martinez',
      mooringResponseDto: { mooringNumber: 'MR-2024-006' },
      technicianUserResponseDto: { name: 'Jennifer', lastName: 'Miller' },
      dueDate: '2024-04-18',
      estimateAmount: 1450,
      workOrderStatusDto: { status: 'Approved' },
    },
    {
      id: 19007,
      customerResponseDto: { customerId: 'CUST-2024-007' },
      firstName: 'David',
      lastName: 'Brown',
      mooringResponseDto: { mooringNumber: 'MR-2024-007' },
      technicianUserResponseDto: { name: 'Charles', lastName: 'Davis' },
      dueDate: '2024-04-20',
      estimateAmount: 1125.5,
      workOrderStatusDto: { status: 'Draft' },
    },
  ]

  const estimatesTableData = dummyEstimates
  // const estimatesTableData = estimateData

  const toast = useRef<Toast>(null)
  const [pageNumber, setPageNumber] = useState(0)
  const [pageNumber1, setPageNumber1] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [totalRecords, setTotalRecords] = useState<number>()

  const onPageChange = (event: any) => {
    setPageNumber(event.page)
    setPageNumber1(event.first)
    setPageSize(event.rows)
  }

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPageNumber(0)
    setPageNumber1(0)
    setSearchText(e.target.value)
  }

  const ActionButtonColumn: ActionButtonColumnProps = {
    header: 'Action',
    buttons: [
      {
        color: 'black',
        label: 'Convert',
        underline: true,
        style: { cursor: 'disable' },
        onClick: (row) => handleConvert(row),
      },
      {
        color: 'black',
        label: 'Edit',
        underline: true,
        onClick: (row) => handleEdit(row),
      },
    ],
    headerStyle: {
      backgroundColor: '#FFFFFF',
      color: '#000000',
      fontWeight: '700',
      fontSize: '12px',
    },
    style: { borderBottom: '1px solid #D5E1EA', backgroundColor: '#FFFFFF', fontWeight: '400' },
  }

  const columnStyle = {
    backgroundColor: '#FFFFFF',
    color: '#000000',
    fontWeight: '700',
    fontSize: '12px',
  }

  const workOrderColumns = useMemo(
    () => [
      {
        id: 'customerResponseDto.customerId',
        label: 'Customer ID',
        style: columnStyle,
      },
      {
        id: 'firstName',
        label: 'Customer Name',
        style: columnStyle,
        body: firstLastName,
      },
      {
        id: 'mooringResponseDto.mooringNumber',
        label: 'Mooring Number',
        style: columnStyle,
      },
      {
        id: 'boatyardResponseDto.boatyardId',
        label: 'Boatyard',
        style: columnStyle,
      },
      {
        id: 'technicianUserResponseDto.name',
        label: 'Assigned to',
        style: columnStyle,
        body: TechnicianfirstLastName,
      },
      {
        id: 'dueDate',
        label: 'Due Date',
        style: columnStyle,
      },
      {
        id: 'workOrderStatusDto.status',
        label: 'Status',
        style: columnStyle,
      },
    ],
    [],
  )

  const getEstimateData = useCallback(async () => {
    try {
      setIsLoading(true)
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
      const response = await getEstimate(params).unwrap()
      const { status, content, message, totalSize } = response as WorkOrderResponse
      if (status === 200 && Array.isArray(content)) {
        setEstimateData(content)
        setTotalRecords(totalSize)
        setIsLoading(false)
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
      const { message: msg } = error as ErrorResponse
      setIsLoading(false)
      console.error('Error occurred while fetching customer data:', msg)
    }
  }, [searchText, selectedCustomerId, pageNumber, pageSize])

  const convertEstimateToWorkOrder = useCallback(async (id: any) => {
    try {
      setIsLoading(true)
      const response = await convertToWorkOrder({ id: id }).unwrap()
      const { status, message } = response as WorkOrderResponse
      if (status === 200) {
        setIsLoading(false)
        toast?.current?.show({
          severity: 'success',
          summary: 'Success',
          detail: message,
          life: 3000,
        })
        getEstimateData()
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
      const { message: msg } = error as ErrorResponse
      setIsLoading(false)
      console.error('Error occurred while fetching customer data:', msg)
    }
  }, [])

  const dataToXlsx = (data: WorkOrderPayload[], fileName = 'EstimateData.xlsx') => {
    const formattedData = data?.map((item) => ({
      CustomerName: item?.customerResponseDto
        ? `${item?.customerResponseDto?.firstName} ${item?.customerResponseDto?.lastName}`
        : '-',
      MooringNumber: item?.mooringResponseDto?.mooringNumber || '-',
      Boatyard: item?.boatyardResponseDto?.boatyardId || '-',
      AssignedTo: item?.technicianUserResponseDto
        ? `${item?.technicianUserResponseDto?.firstName} ${item?.technicianUserResponseDto?.lastName}`
        : '-',
      DueDate: item?.dueDate || '-',
      Status: item?.workOrderStatusDto?.status || '-',
    }))

    const worksheet = utils.json_to_sheet(formattedData)
    worksheet['!cols'] = [
      { wch: 30 }, // Customer Name
      { wch: 20 }, // Mooring Number
      { wch: 20 }, // Boatyard
      { wch: 30 }, // Assigned To
      { wch: 15 }, // Due Date
      { wch: 20 }, // Status
    ]
    const workbook = utils.book_new()
    utils.book_append_sheet(workbook, worksheet, 'Estimates')
    writeFile(workbook, fileName)
  }

  const handleEdit = (rowData: any) => {
    setSelectedCustomer(rowData)
    setEditMode(true)
    setVisible(true)
  }

  const handleConvert = (rowData: any) => {
    convertEstimateToWorkOrder(rowData?.id)
  }

  const handleModalClose = () => {
    setVisible(false)
    setEditMode(false)
    getEstimateData()
  }
  const handleButtonClick = () => {
    setVisible(true)
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      getEstimateData()
    }, 600)
    return () => clearTimeout(timeoutId)
  }, [searchText, selectedCustomerId, pageSize, pageNumber])

  useEffect(() => {
    if (selectedCustomerId) {
      setVisible(false)
      setEditMode(false)
    }
  }, [selectedCustomerId])

  return (
    <div style={{ height: '100vh' }} className={visible ? 'backdrop-blur-lg' : ''}>
      <Header header="GENMOOR SERVE/Estimate" />
      {/* <Toast ref={toast} /> */}
      <div className="">
        <div className="flex justify-end gap-4 mt-8 mr-12">
          <div className="flex text-gray-600 font-extrabold">
            <div className="">
              <img
                src="/assets/images/Download.png"
                alt="Download"
                className="w-30 h-6 cursor-pointer"
                onClick={() => dataToXlsx(estimateData)}
              />
            </div>
          </div>
          <div className="items-center">
            <CustomModal
              buttonText={'ADD NEW'}
              icon={<img src="/assets/images/Plus.png" alt="icon" className="w-3.8 h-3.8 mb-0.5" />}
              children={
                <AddEstimates
                  workOrderData={selectedCustomer}
                  setWorkOrderData={setSelectedCustomer}
                  editModeEstimate={editMode}
                  estimate={true}
                  setVisible={setVisible}
                  toastRef={toast}
                  closeModal={handleModalClose}
                  isAccountRecievable={false}
                />
              }
              headerText={<h1 className="text-xl font-extrabold text-black ml-4">Estimate Form</h1>}
              visible={visible}
              onClick={handleButtonClick}
              onHide={handleModalClose}
              buttonStyle={{ ...AddNewButtonStyle, marginTop: '-16px' }}
              dialogStyle={{
                width: '851px',
                height: '526px',
                borderRadius: '1rem',
              }}
            />
          </div>
        </div>

        <div
          style={{
            height: 'calc(100vh - 160px)',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: '#FFFFFF',
            border: '1px solid #D5E1EA',
            borderRadius: '10px',
            marginTop: '7px',
            width: 'screen',
            marginLeft: '45px',
            marginRight: '35px',
          }}>
          <div className="flex items-center justify-between bg-theme-gradient p-2 rounded-tl-[10px] rounded-tr-[10px]">
            <h1 className="p-2 text-xl font-extrabold text-white">Estimate</h1>

            <div className="relative inline-block">
              <div className="relative mt-1">
                <img
                  src="/assets/images/Search.png"
                  alt="search icon"
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5"
                  data-testid="search-icon"
                />
                <InputText
                  value={searchText}
                  onChange={handleSearch}
                  placeholder="Search"
                  id="placeholderText"
                  className="pl-10 w-[237px] h-[35px] rounded-lg border border-[#D5E1EA] bg-white text-[#10293A] placeholder:text-[#7A8A9A] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex-grow relative overflow-auto">
            <DataTableComponent
              tableStyle={{
                fontSize: '12px',
                color: '#000000',
                fontWeight: 600,
                backgroundColor: '#F9FAFB',
              }}
              data={estimatesTableData}
              columns={workOrderColumns}
              actionButtons={ActionButtonColumn}
              style={{ borderBottom: '1px solid #D5E1EA', fontWeight: '400' }}
              emptyMessage={
                <div className="text-center mt-28">
                  <img
                    src="/assets/images/empty.png"
                    alt="Empty Data"
                    className="w-28 mx-auto mb-4"
                  />
                  <p className="text-gray-500 font-[600] text-lg">{properties.noDataMessage}</p>
                </div>
              }
            />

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

          <div style={{ position: 'relative' }}>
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
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Estimates
